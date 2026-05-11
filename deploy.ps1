# Build and deploy this Astro portfolio to IONOS via SFTP.
# Credentials are read from deploy.config.ps1. Run from PowerShell: .\deploy.ps1

$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

$configPath = Join-Path $PSScriptRoot 'deploy.config.ps1'
if (-not (Test-Path $configPath)) {
  Write-Host "Missing deploy.config.ps1. Copy deploy.config.example.ps1 to deploy.config.ps1 and fill in your IONOS credentials." -ForegroundColor Yellow
  exit 1
}
. $configPath

$winscp = $null
foreach ($p in @(
  'C:\Program Files (x86)\WinSCP\WinSCP.com',
  'C:\Program Files\WinSCP\WinSCP.com'
)) {
  if (Test-Path $p) {
    $winscp = $p
    break
  }
}

if (-not $winscp) {
  Write-Host "WinSCP not found. Install it from https://winscp.net/eng/download.php using the default install path." -ForegroundColor Red
  exit 1
}

Write-Host "[1/4] Building Astro site..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) {
  Write-Host "Build failed." -ForegroundColor Red
  exit 1
}

$distPath = Join-Path $PSScriptRoot 'dist'
if (-not (Test-Path $distPath)) {
  Write-Host "dist folder not found after build." -ForegroundColor Red
  exit 1
}

Write-Host "[2/4] Syncing dist to $IONOS_HOST$IONOS_REMOTE_PATH ..." -ForegroundColor Cyan

$logFile = Join-Path $env:TEMP 'artist-portfolio-deploy.log'
$sshHostKey = if ($IONOS_HOSTKEY) { "-hostkey=`"$IONOS_HOSTKEY`"" } else { "-hostkey=*" }
$session = "sftp://$IONOS_USER@$IONOS_HOST/"
$remoteRoot = $IONOS_REMOTE_PATH.TrimEnd('/')
if (-not $remoteRoot) {
  $remoteRoot = ''
}
$looseArtworkMask = "$remoteRoot/images/artwork/*.webp"

$cmds = @(
  "open `"$session`" -password=`"$IONOS_PASS`" $sshHostKey",
  "synchronize remote `"$distPath`" `"$IONOS_REMOTE_PATH`"",
  "option batch continue",
  "rm `"$looseArtworkMask`"",
  "option batch abort",
  "exit"
)

& $winscp /log="$logFile" /loglevel=0 /command @cmds
$exit = $LASTEXITCODE

if ($exit -ne 0) {
  Write-Host "Sync failed with exit code $exit. Log: $logFile" -ForegroundColor Red
  exit $exit
}

Write-Host "[3/4] Removed stale loose artwork files from $looseArtworkMask if present." -ForegroundColor Cyan
$siteUrl = if ($SITE_URL) { $SITE_URL } else { 'your website' }
Write-Host "[4/4] Done. $siteUrl is updated." -ForegroundColor Green
