// Where comments go when decorators leave.
import { Reflect as Reflect } from "@flamework/core";
interface Mark {
    (target: defined, key?: string, descriptor?: defined): never;
    _flamework_Decorator: never;
}
interface Given {
    _flamework_Parameters: never;
}
declare const On: ((...names: string[]) => Mark) & Given;
// Before.
// Between.
export class First {
    // Before the field.
    // Between the field's.
    public a = 1; // Beside the field.
    static {
        // (Flamework) First metadata
        Reflect["defineMetadata"](First, "identifier", "decorator_comments@First");
    }
}
// (Flamework) First decorators
Reflect["decorate"](First, "decorator_comments@On", On, [
    "a"
]);
// (Flamework) First.a decorators
Reflect["decorate"](First, "decorator_comments@On", On, [], "a", false);
// After.
/* Block. */ class Second {
    static {
        // (Flamework) Second metadata
        Reflect["defineMetadata"](Second, "identifier", "decorator_comments@Second");
    }
} // Beside.
// (Flamework) Second decorators
Reflect["decorate"](Second, "decorator_comments@On", On, [
    "b", "c"
]);
class Third {
    public a = 1;
    static {
        // (Flamework) Third metadata
        Reflect["defineMetadata"](Third, "identifier", "decorator_comments@Third");
    }
}
// (Flamework) Third.a decorators
Reflect["decorate"](Third, "decorator_comments@On", On, [], "a", false);
print(1);
class Fourth {
    static {
        // (Flamework) Fourth metadata
        Reflect["defineMetadata"](Fourth, "identifier", "decorator_comments@Fourth");
    }
}
// (Flamework) Fourth decorators
Reflect["decorate"](Fourth, "decorator_comments@On", On, []);
class Fifth {
    public a() { } // Beside the method.
    static {
        // (Flamework) Fifth metadata
        Reflect["defineMetadata"](Fifth, "identifier", "decorator_comments@Fifth");
    }
}
// (Flamework) Fifth decorators
Reflect["decorate"](Fifth, "decorator_comments@On", On, []);
Reflect["decorate"](Fifth, "decorator_comments@On", On, []);
print(new First().a);
