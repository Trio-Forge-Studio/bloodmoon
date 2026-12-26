# measure-one.py OUT COMMAND...: runs COMMAND and writes what the kernel says of it once it has ended: times, peak memory and page
# faults, of it and of the processes it waited for. For lib/measure.mjs, where systemd gives no scope to measure in.
import os
import sys
import time

start = time.monotonic_ns()
pid = os.posix_spawnp(sys.argv[2], sys.argv[2:], os.environ)
_, status, used = os.wait4(pid, 0)
wall = time.monotonic_ns() - start
with open(sys.argv[1], "w") as out:
    print("code", os.waitstatus_to_exitcode(status), file=out)
    print("wall_ns", wall, file=out)
    print("user_usec", round(used.ru_utime * 1e6), file=out)
    print("system_usec", round(used.ru_stime * 1e6), file=out)
    print("usage_usec", round((used.ru_utime + used.ru_stime) * 1e6), file=out)
    print("peak_kib", used.ru_maxrss, file=out)
    print("faults", used.ru_minflt + used.ru_majflt, file=out)
