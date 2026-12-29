# The first release on npm, by hand. npm only lets a workflow publish a package that exists, so
# somebody has to publish each of the five once. After this, .github/workflows/release.yml does it.
#
#   powershell -ExecutionPolicy Bypass -File npm\first-release.ps1 RUN
#
# RUN is the number of the run of the workflow "Packages" that built the packages. The script
#   1. looks at npm, at gh and at who is signed in, and asks before it goes on;
#   2. downloads the five packages of that run and shows them;
#   3. publishes them, the programs first and "bloodmoon" last;
#   4. tells npm to trust release.yml in this repository, for each of the five.
# npm opens the browser when it wants your passkey. There you can tick that it need not ask
# again for five minutes. After a stop, start the script again: what is done already stays done.
# It asks for no password or token, and keeps none.
#
#   -DryRun     shows all of it, and publishes and changes nothing
param(
    [Parameter(Mandatory = $true)][string]$Run,
    [switch]$DryRun,
    # For release/npm/try_release.mjs only: another registry, and packages that are on this machine already.
    [string]$Registry = 'https://registry.npmjs.org/',
    [string]$From = ''
)
$ErrorActionPreference = 'Stop'
$repo = 'Trio-Forge-Studio/bloodmoon'
$names = '@rofoundry/bloodmoon-win32-x64', '@rofoundry/bloodmoon-linux-x64', '@rofoundry/bloodmoon-linux-arm64', '@rofoundry/bloodmoon-darwin-arm64', 'bloodmoon'
$npm = if ($env:OS -eq 'Windows_NT') { 'npm.cmd' } else { 'npm' }

function Stop-Here($why) { Write-Host "`nStopped: $why" -ForegroundColor Red; exit 1 }
function Step($what) { Write-Host "`n== $what" -ForegroundColor Cyan }

# SHA-1, as npm notes it.
function Get-Checksum($file) {
    $sha = [Security.Cryptography.SHA1]::Create()
    return [BitConverter]::ToString($sha.ComputeHash([IO.File]::ReadAllBytes($file))).Replace('-', '').ToLower()
}

# What npm has of this version: the checksum of the file, or nothing.
function Get-Published($name, $version) {
    try { return (Invoke-RestMethod -UseBasicParsing "$Registry$name/$version").dist.shasum }
    catch {
        if ($_.Exception.Response -and [int]$_.Exception.Response.StatusCode -eq 404) { return $null }
        Stop-Here "npm does not say whether $name $version is there: $($_.Exception.Message)"
    }
}

Step 'npm and gh'
$has = & $npm --version
if ([version]($has -replace '-.*') -lt [version]'11.15.0') { Stop-Here "npm is $has, and 11.15 or newer is needed. Run: npm install --global npm@11" }
Write-Host "npm $has"
if (-not $From) {
    if (-not (Get-Command gh -ErrorAction SilentlyContinue)) { Stop-Here 'gh, the program of GitHub, is not installed' }
    $about = & gh run view $Run -R $repo --json 'workflowName,headBranch,headSha,conclusion' | ConvertFrom-Json
    if ($LASTEXITCODE -ne 0) { Stop-Here "GitHub does not know the run $Run" }
    if ($about.workflowName -ne 'Packages' -or $about.headBranch -ne 'main' -or $about.conclusion -ne 'success') {
        Stop-Here "run $Run is `"$($about.workflowName)`" on $($about.headBranch) and ended with `"$($about.conclusion)`". It has to be a successful run of Packages on main"
    }
    Write-Host "Run $Run built commit $($about.headSha) of main"
}

Step 'Who publishes'
if ($DryRun) { Write-Host 'Not asked in a dry run' }
else {
    $who = & $npm whoami --registry $Registry
    if ($LASTEXITCODE -ne 0) {
        Write-Host 'Nobody is signed in to npm. The browser opens for it.'
        & $npm login --registry $Registry
        if ($LASTEXITCODE -ne 0) { Stop-Here 'signing in did not work' }
        $who = & $npm whoami --registry $Registry
    }
    $me = (& $npm profile get --json --registry $Registry | Out-String) | ConvertFrom-Json
    Write-Host "Account: $who"
    Write-Host "Address: $($me.email)"
    if (-not $me.tfa) { Write-Host 'This account has no two-factor sign-in, which npm asks for: npmjs.com, Account, Enable 2FA' -ForegroundColor Yellow }
    Write-Host "`nnpm shows this name and this address to everybody, with each package." -ForegroundColor Yellow
    if ((Read-Host 'Type yes to go on with them') -ne 'yes') { Stop-Here 'nothing was published' }
}

Step 'The packages'
$dir = $From
if (-not $dir) {
    $dir = Join-Path ([IO.Path]::GetTempPath()) "bloodmoon-release-$Run"
    if (Test-Path $dir) { Remove-Item -Recurse -Force $dir }
    & gh run download $Run -R $repo -n packages -D $dir
    if ($LASTEXITCODE -ne 0) { Stop-Here 'the packages could not be downloaded' }
}
$files = @(Get-ChildItem $dir -Filter *.tgz)
$last = @($files | Where-Object { $_.Name -match '^bloodmoon-\d' })
if ($files.Count -ne 5 -or $last.Count -ne 1) { Stop-Here "there are $($files.Count) packages in $dir, not the five" }
$version = $last[0].Name -replace '^bloodmoon-(.*)\.tgz$', '$1'
$packages = foreach ($name in $names) {
    $file = Join-Path $dir (($name -replace '^@' -replace '/', '-') + "-$version.tgz")
    if (-not (Test-Path $file)) { Stop-Here "$file is missing" }
    [pscustomobject]@{
        Name = $name; Version = $version; MB = [math]::Round((Get-Item $file).Length / 1MB, 2)
        Checksum = Get-Checksum $file; File = $file
    }
}
$packages | Format-Table Name, Version, MB, Checksum -AutoSize | Out-String | Write-Host
Write-Host 'A version that is published once can never be used again, also when it is taken back.'
if (-not $DryRun -and (Read-Host "Type yes to publish these five") -ne 'yes') { Stop-Here 'nothing was published' }

foreach ($p in $packages) {
    Step "$($p.Name) $version"
    $there = Get-Published $p.Name $version
    if ($there -and $there -ne $p.Checksum) { Stop-Here "$($p.Name) $version is on npm already, and is another file" }
    if ($there) { Write-Host 'On npm already'; continue }
    # npm gives the first version of a package the tag "latest" in any case.
    $words = 'publish', $p.File, '--tag', 'latest', '--access', 'public', '--registry', $Registry
    if ($DryRun) { $words += '--dry-run' }
    & $npm @words
    if ($LASTEXITCODE -ne 0) { Stop-Here "$($p.Name) did not go out. Start the script again: it goes on here" }
}

Step 'npm trusts release.yml from now on'
$open = @()
foreach ($p in $packages) {
    $words = 'trust', 'github', $p.Name, '--repo', $repo, '--file', 'release.yml', '--env', 'npm', '--allow-publish', '--yes', '--registry', $Registry
    if ($DryRun) { $words += '--dry-run' }
    & $npm @words
    if ($LASTEXITCODE -ne 0) {
        # There can be only one for each package, so after a stop this is the one from before.
        Write-Host "What npm has for $($p.Name):"
        & $npm trust list $p.Name --registry $Registry
        $open += $p.Name
    }
    Start-Sleep -Seconds 2
}

if ($DryRun) { Write-Host "`nThat was a dry run: nothing was published or changed." -ForegroundColor Green; exit 0 }
Write-Host "`n$version is on npm: https://www.npmjs.com/package/bloodmoon" -ForegroundColor Green
if ($open.Count -gt 0) {
    Write-Host "Look above at $($open -join ', '): npm has to show release.yml, $repo, npm and publish there." -ForegroundColor Yellow
    Write-Host 'If it shows nothing, start the script again.' -ForegroundColor Yellow
}
Write-Host 'The next version has to go out through release.yml within two days, or npm forgets the trust again.'
