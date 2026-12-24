# Tries the things of `testing/notes/roblox.md` that nobody has tried here, on Windows, with Studio installed and
# logged in. Nothing is uploaded, and the place is a file of its own in a new folder under $env:TEMP.
#
#   powershell -ExecutionPolicy Bypass -File testing\notes\studio\try.ps1 [-Only NAME]
#
# With -Only, just the trials whose name begins so: questions, trial, player, more.
#
# 1. questions.luau, once, in edit mode.
# 2. trial.rbxlx, five times: does a script in Run mode get its result out, and how often is it lost?
# 3. player.rbxlx, once, in Play mode: when do the events of a character fire?
# 4. more.luau in edit mode and more.rbxlx in Play mode, once each: what the answers to 1 and 3 left open.
# `results/` has what it said on 24 December 2026.
# Every Studio it started is ended again by its process id. One that is open already is left alone.
param([string]$Only = '')
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$command = (Get-ItemProperty -Path 'Registry::HKEY_CLASSES_ROOT\roblox-studio\shell\open\command').'(default)'
$studio = [regex]::Match($command, '^"([^"]+)"').Groups[1].Value
if (-not (Test-Path $studio)) { Write-Error "Studio was not found: $command"; exit 1 }
# Studio writes UTF-8; Windows PowerShell would read and print it as something else.
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false
$work = Join-Path $env:TEMP ("bloodmoon-studio-" + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory $work | Out-Null

function Invoke-Trial($name, $from, $script, $last, $seconds) {
	if ($Only -and -not $name.StartsWith($Only)) { return }
	$place = Join-Path $work "$name.rbxlx"
	$log = Join-Path $work "$name.log"
	Copy-Item (Join-Path $here $from) $place
	$watch = [Diagnostics.Stopwatch]::StartNew()
	$words = @('--task', 'RunScript', '--localPlaceFile', "`"$place`"", '--runScriptFile', "`"$(Join-Path $here $script)`"", '--outputFile', "`"$log`"", '--quitAfterExecution')
	$process = Start-Process -FilePath $studio -ArgumentList $words -PassThru
	$how = 'TOOK TOO LONG'
	while ($watch.Elapsed.TotalSeconds -lt $seconds) {
		Start-Sleep -Milliseconds 100
		if ($process.HasExited) { $how = "ended by itself, exit code $($process.ExitCode)"; break }
		if ((Test-Path $log) -and (Select-String -Path $log -SimpleMatch $last -Quiet -ErrorAction SilentlyContinue)) { $how = 'said its last line'; break }
	}
	$took = $watch.Elapsed.TotalSeconds
	if (-not $process.HasExited -and -not $process.WaitForExit(20000)) {
		& taskkill /T /F /PID $process.Id | Out-Null
		$how += ', had to be ended'
	}
	"== {0}: {1}, {2:n1} s" -f $name, $how, $took
	if (Test-Path $log) { Get-Content $log -Encoding UTF8 } else { '(no output file)' }
}

Invoke-Trial 'questions' 'trial.rbxlx' 'questions.luau' 'END OF THE QUESTIONS' 90
1..5 | ForEach-Object { Invoke-Trial "trial$_" 'trial.rbxlx' 'start.luau' 'TRIAL END' 60 }
Invoke-Trial 'player' 'player.rbxlx' 'start.luau' 'TRIAL END' 120
Invoke-Trial 'more' 'trial.rbxlx' 'more.luau' 'END OF THE QUESTIONS' 90
Invoke-Trial 'more-play' 'more.rbxlx' 'start.luau' 'TRIAL END' 120
Remove-Item -Recurse -Force $work
