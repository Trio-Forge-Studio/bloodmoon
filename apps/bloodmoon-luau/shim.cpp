// Luau behind functions that neither throw nor jump: Luau raises its errors as C++ exceptions, and each
// starts and ends in this file. Blood calls these functions, and only `host.layout` and `host.solve` call Blood.
#include "lua.h"
#include "luacode.h"
#include "lualib.h"

#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <filesystem>
#include <map>
#include <string>
#include <vector>

// The functions of `src/layout.blood`, which never throw and never call Luau. Blood's `[u8]` is a pointer and a size, and what
// they answer is below 0 when they could not do it.
struct Layout
{
    uint64_t state = 0;
    int64_t (*make)(uint64_t) = nullptr;
    int64_t (*drop)(uint64_t, uint64_t) = nullptr;
    int64_t (*solve)(uint64_t, uint64_t, const uint8_t*, size_t) = nullptr;
    int64_t (*answer)(uint64_t, uint64_t, uint8_t*, size_t) = nullptr;
    int64_t (*missing)(uint64_t, uint8_t*, size_t) = nullptr;
    int64_t (*font)(uint64_t, const uint8_t*, size_t) = nullptr;
};

struct Machine
{
    Layout layout;
    lua_State* L = nullptr;
    std::map<std::string, std::string> given; // what host.read finds before it looks on the disk
    std::string told;                         // what the program told
    std::string text;                         // why the last program was refused or failed
    size_t used = 0, most = 0;                // bytes of memory; most is 0 when there is no limit
    bool is_sealed = false;
    double end = 0;                           // when the program has to end, in lua_clock's seconds; 0 is never
    lua_State* keeper = nullptr;              // the coroutine that called host.limit,
    double limit = 0;                         // and when the others have to stop
    const char* late = nullptr;               // why they were stopped,
    std::string where;                        // and where the first of them was
    unsigned steps = 0;                       // counts the calls of interrupt
};

static Machine* machine(lua_State* L)
{
    return static_cast<Machine*>(lua_callbacks(L)->userdata);
}

static void* allocate(void* data, void* block, size_t old_size, size_t size)
{
    Machine* m = static_cast<Machine*>(data);
    if (size == 0)
    {
        free(block);
        m->used -= old_size;
        return nullptr;
    }
    // Twice the limit is an error at once; between, the program is stopped at its next step.
    if (m->most && size > old_size && m->used + (size - old_size) > 2 * m->most)
        return nullptr;
    void* moved = realloc(block, size);
    if (moved)
        m->used += size - old_size;
    return moved;
}

static const char TIME[] = "took too long";
static const char MEMORY[] = "used too much memory";

// Luau calls this at every loop, call, and step of a pattern. A coroutine is stopped by making it yield, and
// the whole program by a break: neither is an error, so no pcall hears of it. Where a C function waits below
// (table.sort, a pattern), only an error can leave it, and the next call here does the rest.
static void interrupt(lua_State* L, int gc)
{
    if (gc >= 0)
        return; // during a collection nothing may be raised
    Machine* m = machine(L);
    bool is_full = m->most && m->used > m->most;
    if (!is_full && !m->end && !m->limit)
        return;
    if (!is_full && !m->late && m->text.empty() && ++m->steps % 64)
        return; // to read the clock at each step of a loop takes longer than the loop
    double now = lua_clock();
    if (m->limit && L != m->keeper)
    {
        if (!m->late && (is_full || now >= m->limit))
        {
            m->late = is_full ? MEMORY : TIME;
            m->where = lua_debugtrace(L); // takes none of Luau's memory
        }
        if (m->late && lua_isyieldable(L))
        {
            lua_yield(L, 0);
            return;
        }
        if (m->late)
            luaL_error(L, "%s", m->late);
    }
    const char* why = m->end && now >= m->end ? TIME : is_full && !m->keeper ? MEMORY : nullptr;
    if (!why)
        return;
    m->text = why;
    if (lua_isyieldable(L))
        lua_break(L);
    else
        luaL_error(L, "%s", why);
}

// host.tell(text): Blood takes it when the program has ended.
static int host_tell(lua_State* L)
{
    size_t size;
    const char* text = luaL_checklstring(L, 1, &size);
    machine(L)->told.append(text, size);
    return 0;
}

// host.read(name): what Blood gave under that name, or the file on the disk; nil when there is neither.
static int host_read(lua_State* L)
{
    Machine* m = machine(L);
    const char* name = luaL_checkstring(L, 1);
    auto given = m->given.find(name);
    if (given != m->given.end())
    {
        lua_pushlstring(L, given->second.data(), given->second.size());
        return 1;
    }
    std::string text;
    bool is_whole = false;
    if (FILE* file = fopen(name, "rb"))
    {
        char part[16384];
        while (size_t n = fread(part, 1, sizeof(part), file))
            text.append(part, n);
        is_whole = !ferror(file); // a folder can be opened, not read
        fclose(file);
    }
    if (is_whole)
        lua_pushlstring(L, text.data(), text.size());
    else
        lua_pushnil(L);
    return 1;
}

// host.list(folder): its names in order, each of a folder with a "/" at the end; nil when it is no folder.
static int host_list(lua_State* L)
{
    namespace fs = std::filesystem;
    const char* folder = luaL_checkstring(L, 1);
    std::map<std::string, bool> names;
    std::error_code wrong;
    for (fs::directory_iterator at(folder, wrong), end; !wrong && at != end; at.increment(wrong))
    {
        std::error_code unknown; // a link to nowhere is no folder
        names[at->path().filename().string()] = at->is_directory(unknown);
    }
    if (wrong)
    {
        lua_pushnil(L);
        return 1;
    }
    lua_createtable(L, int(names.size()), 0);
    int count = 0;
    for (const auto& [name, is_folder] : names)
    {
        std::string text = is_folder ? name + "/" : name;
        lua_pushlstring(L, text.data(), text.size());
        lua_rawseti(L, -2, ++count);
    }
    return 1;
}

// The bytecode of a source, or of its syntax error, which loading it then gives.
static char* compile(const char* source, size_t size, size_t* out, bool is_counted = false)
{
    // Luau answers type(x) and the like without calling them, unless told that they are not its own. These are what an
    // environment may have others of.
    static const char* const ours[] = {"typeof", "type", "getmetatable", "vector.create", nullptr};
    lua_CompileOptions o = {};
    o.optimizationLevel = 1;
    o.debugLevel = 1;
    o.coverageLevel = is_counted ? 1 : 0; // an instruction before each statement that counts how often it ran
    o.disabledBuiltins = ours;
    return luau_compile(source, size, &o, out);
}

// host.compile(source, is_counted): bytecode in a buffer, to load as often as one likes. Of a counted one `host.counts` tells.
static int host_compile(lua_State* L)
{
    size_t size, out = 0;
    const char* source = luaL_checklstring(L, 1, &size);
    std::string code;
    if (char* made = compile(source, size, &out, lua_toboolean(L, 2)))
    {
        code.assign(made, out);
        free(made);
    }
    memcpy(lua_newbuffer(L, code.size()), code.data(), code.size());
    return 1;
}

// host.load(bytecode, name, environment): the function, or nil and the syntax error.
static int host_load(lua_State* L)
{
    size_t size;
    const char* code = static_cast<const char*>(luaL_checkbuffer(L, 1, &size));
    const char* name = luaL_checkstring(L, 2);
    luaL_checktype(L, 3, LUA_TTABLE);
    // Luau looks the globals up while it loads, not in the environment but in those of the thread, and keeps what it
    // finds when they are safe. So the environment becomes the thread's, and is not safe until the end.
    lua_State* T = lua_newthread(L);
    lua_pushvalue(L, 3);
    lua_xmove(L, T, 1);
    lua_replace(T, LUA_GLOBALSINDEX);
    lua_setsafeenv(L, 3, false);
    int is_wrong = luau_load(T, name, code, size, 0);
    lua_xmove(T, L, 1);
    if (is_wrong)
    {
        lua_pushnil(L);
        lua_insert(L, -2);
        return 2;
    }
    lua_setsafeenv(L, 3, true); // the fast ways to math.max and the like, until a script asks for getfenv
    return 1;
}

// host.counts(function, counts): adds to the table how often each line ran on which a statement begins, by its number. For
// what `host.load` gave of counted bytecode; the functions inside are in it.
static int host_counts(lua_State* L)
{
    luaL_checktype(L, 1, LUA_TFUNCTION);
    luaL_checktype(L, 2, LUA_TTABLE);
    if (lua_iscfunction(L, 1))
        luaL_argerror(L, 1, "a function of Luau expected");
    std::vector<double> all;
    lua_getcoverage(L, 1, &all, [](void* context, const char*, int, int, const int* hits, size_t size) {
        std::vector<double>& all = *static_cast<std::vector<double>*>(context);
        if (all.size() < size)
            all.resize(size, -1);
        for (size_t line = 0; line < size; ++line)
            if (hits[line] > all[line])
                all[line] = hits[line];
    });
    for (size_t line = 0; line < all.size(); ++line)
    {
        if (all[line] < 0)
            continue;
        lua_rawgeti(L, 2, int(line));
        lua_pushnumber(L, lua_tonumber(L, -1) + all[line]);
        lua_rawseti(L, 2, int(line));
        lua_pop(L, 1);
    }
    return 0;
}

// host.vector(metatable): where `v.Magnitude`, `v:Dot(w)` and so on of every vector come from.
static int host_vector(lua_State* L)
{
    luaL_checktype(L, 1, LUA_TTABLE);
    lua_pushvector(L, 0, 0, 0);
    lua_pushvalue(L, 1);
    lua_setmetatable(L, -2);
    return 0;
}

// host.limit(seconds): from now on every other coroutine than this one is stopped after so long, or when the
// machine is full: it yields, and cannot go on. 0 takes the limit away. Gives why the limit before stopped one, and the
// traceback of the first that it stopped; or nil.
static int host_limit(lua_State* L)
{
    double seconds = luaL_checknumber(L, 1);
    Machine* m = machine(L);
    const char* late = m->late;
    m->late = nullptr;
    m->keeper = L;
    if (seconds > 0 && m->most && m->used > m->most)
        lua_gc(L, LUA_GCCOLLECT, 0); // what a coroutine stopped before had filled
    m->limit = seconds > 0 ? lua_clock() + seconds : 0;
    lua_pushstring(L, late); // null is nil
    if (late)
        lua_pushlstring(L, m->where.data(), m->where.size());
    return late ? 2 : 1;
}

// In fonts.cpp, which `build.mjs` makes: a font by its name in `packages/layout/fonts/list.txt`, or null.
const unsigned char* bm_font(const char* name, size_t name_size, size_t* size);

struct Scene
{
    Machine* machine;
    int64_t number;
};

// host.layout(): a scene, which goes when Luau lets go of it.
static int host_layout(lua_State* L)
{
    Machine* m = machine(L);
    Scene* scene = static_cast<Scene*>(lua_newuserdatadtor(L, sizeof(Scene), [](lua_State*, void* data) {
        Scene* scene = static_cast<Scene*>(data);
        if (scene->number >= 0)
            scene->machine->layout.drop(scene->machine->layout.state, uint64_t(scene->number));
    }));
    *scene = {m, -1};
    scene->number = m->layout.make(m->layout.state);
    return 1;
}

// host.solve(scene, changes, size, answers?): the answers, in the buffer that was given or a larger one. The buffers do not
// move while Blood has them, as nothing there runs Luau.
static int host_solve(lua_State* L)
{
    const Layout& at = machine(L)->layout;
    Scene* scene = static_cast<Scene*>(lua_touserdata(L, 1));
    if (!scene)
        luaL_typeerror(L, 1, "scene");
    size_t size, room = 0;
    const uint8_t* changes = static_cast<const uint8_t*>(luaL_checkbuffer(L, 2, &size));
    size_t told = size_t(luaL_checkinteger(L, 3));
    if (told > size)
        luaL_argerror(L, 3, "more than the buffer has");
    int64_t wanted = at.solve(at.state, uint64_t(scene->number), changes, told);
    if (wanted < 0)
        luaL_error(L, "the layout refused the changes"); // Blood has returned: no frame of it is left
    // Fonts are only read when a text needs one.
    uint8_t name[256];
    bool is_more = false;
    for (int64_t length; (length = at.missing(at.state, name, sizeof(name))) > 0;)
    {
        size_t bytes;
        if (const unsigned char* font = bm_font(reinterpret_cast<const char*>(name), size_t(length), &bytes))
            is_more = at.font(at.state, font, bytes) == 0 || is_more;
    }
    if (is_more)
        at.solve(at.state, uint64_t(scene->number), changes, 0);
    uint8_t* answers = lua_isbuffer(L, 4) ? static_cast<uint8_t*>(luaL_checkbuffer(L, 4, &room)) : nullptr;
    if (answers && answers != changes && room >= size_t(wanted))
        lua_pushvalue(L, 4);
    else
        answers = static_cast<uint8_t*>(lua_newbuffer(L, room = size_t(wanted) * 3 / 2));
    at.answer(at.state, uint64_t(scene->number), answers, room);
    return 1;
}

extern "C" void bm_luau_layout(Machine* m, uint64_t state, int64_t (*make)(uint64_t), int64_t (*drop)(uint64_t, uint64_t),
    int64_t (*solve)(uint64_t, uint64_t, const uint8_t*, size_t), int64_t (*answer)(uint64_t, uint64_t, uint8_t*, size_t),
    int64_t (*missing)(uint64_t, uint8_t*, size_t), int64_t (*font)(uint64_t, const uint8_t*, size_t))
{
    m->layout = {state, make, drop, solve, answer, missing, font};
}

// A new machine with Luau's libraries and `host`, or null. `most`: the bytes a program may use, or 0.
extern "C" Machine* bm_luau_open(size_t most)
{
    Machine* m = nullptr;
    try
    {
        m = new Machine;
        m->L = lua_newstate(allocate, m);
        if (lua_State* L = m->L)
        {
            lua_callbacks(L)->userdata = m;
            luaL_openlibs(L);
            lua_newtable(L);
            const luaL_Reg host[] = {{"tell", host_tell}, {"read", host_read}, {"list", host_list}, {"compile", host_compile}, {"load", host_load},
                {"vector", host_vector}, {"counts", host_counts}, {"limit", host_limit}, {"layout", host_layout}, {"solve", host_solve}, {nullptr, nullptr}};
            luaL_register(L, nullptr, host);
            lua_setglobal(L, "host");
            lua_callbacks(L)->interrupt = interrupt;
            m->most = most;
            return m;
        }
    }
    catch (...)
    {
        if (m && m->L)
            lua_close(m->L);
    }
    delete m;
    return nullptr;
}

extern "C" void bm_luau_close(Machine* m)
{
    lua_close(m->L);
    delete m;
}

// Lets host.read find `text` under `name`.
extern "C" void bm_luau_give(Machine* m, const char* name, size_t name_size, const char* text, size_t size)
{
    m->given[std::string(name, name_size)].assign(text, size);
}

// From here on nobody can change the libraries and the globals there are. A program loaded later sees them, and
// writes its own globals to a table of its own.
extern "C" void bm_luau_seal(Machine* m)
{
    luaL_sandbox(m->L);
    m->is_sealed = true;
}

// Makes a coroutine that will run `source`: its number, or 0 with the reason in the text. `name` begins with
// "=" or "@", as Luau has it.
extern "C" int bm_luau_load(Machine* m, const char* name, size_t name_size, const char* source, size_t size)
{
    lua_State* L = m->L;
    int top = lua_gettop(L);
    char* code = nullptr;
    int program = 0;
    try
    {
        std::string chunk(name, name_size);
        size_t length = 0;
        code = compile(source, size, &length);
        lua_State* T = lua_newthread(L);
        if (m->is_sealed)
            luaL_sandboxthread(T);
        if (luau_load(T, chunk.c_str(), code, length, 0) == 0)
            program = lua_ref(L, -1);
        else
            m->text = lua_tostring(T, -1);
    }
    catch (...)
    {
        m->text = "not enough memory";
    }
    free(code);
    lua_settop(L, top);
    return program;
}

// Runs a program to its end, once: 0 it ended, 1 it failed, 2 it was stopped after `seconds` (0: no limit) or
// for its memory. The text then says why, with the traceback.
extern "C" int bm_luau_run(Machine* m, int program, double seconds)
{
    lua_State* L = m->L;
    int top = lua_gettop(L);
    int status = LUA_ERRMEM;
    m->text.clear();
    m->late = nullptr;
    m->keeper = nullptr;
    m->limit = 0;
    try
    {
        lua_getref(L, program);
        lua_State* T = lua_tothread(L, -1);
        if (T && lua_costatus(L, T) == LUA_COSUS && lua_status(T) == LUA_OK)
        {
            m->end = seconds > 0 ? lua_clock() + seconds : 0;
            status = lua_resume(T, nullptr, 0);
            m->end = 0;
            m->limit = 0;
            if (status == LUA_YIELD)
                m->text = "yielded, and nothing will resume it";
            else if (status != LUA_OK && status != LUA_BREAK)
            {
                size_t size = 0;
                const char* why = lua_tolstring(T, -1, &size);
                m->text = why ? std::string(why, size) : "an error that is not a text";
            }
            if (status != LUA_OK)
            {
                size_t most = m->most;
                m->most = 0; // for the text of the traceback
                luaL_traceback(L, T, nullptr, 0); // the frames are still there
                m->text.append("\n").append(lua_tostring(L, -1));
                m->most = most;
            }
            lua_resetthread(T); // it cannot run again, and lets go of what it held
            if (m->most && m->used > m->most)
                lua_gc(L, LUA_GCCOLLECT, 0);
        }
        else
            m->text = "this program ran already";
    }
    catch (...)
    {
        m->text = "not enough memory";
    }
    lua_settop(L, top);
    return status == LUA_OK ? 0 : status == LUA_BREAK ? 2 : 1;
}

static size_t copy(const std::string& from, char* out, size_t room)
{
    if (size_t size = from.size() < room ? from.size() : room)
        memcpy(out, from.data(), size);
    return from.size();
}

// Copies the text, as much as there is room for; the answer is its whole size.
extern "C" size_t bm_luau_text(Machine* m, char* out, size_t room)
{
    return copy(m->text, out, room);
}

// The same for what the program told. Once it was copied whole, it is forgotten.
extern "C" size_t bm_luau_told(Machine* m, char* out, size_t room)
{
    size_t size = copy(m->told, out, room);
    if (size <= room)
        m->told.clear();
    return size;
}
