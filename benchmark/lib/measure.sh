#!/usr/bin/env bash
# measure.sh OUT COMMAND...: runs COMMAND in the cgroup this script was started in (a systemd
# scope of its own) and writes its exit code, wall time and the cgroup's CPU time and peak
# memory to OUT. The cgroup holds every process COMMAND starts, so these cover the whole tree.
out=$1
shift
cg=/sys/fs/cgroup$(cut -d: -f3 /proc/self/cgroup)
start=$(date +%s%N)
"$@"
code=$?
end=$(date +%s%N)
{
	echo "code $code"
	echo "wall_ns $((end - start))"
	cat "$cg/cpu.stat"
	echo "memory_peak $(cat "$cg/memory.peak")"
	grep -E '^(anon|file) ' "$cg/memory.stat"
} >"$out"
exit $code
