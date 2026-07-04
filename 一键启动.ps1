param(
  [int]$WebPort = 3000,
  [int]$DbPort = 5432,
  [string]$DbPassword = "password",
  [switch]$SkipInstall,
  [switch]$UseDocker
)

$ErrorActionPreference = "Stop"

$launcher = Join-Path $PSScriptRoot "start.ps1"
if (-not (Test-Path $launcher)) {
  throw "start.ps1 was not found in the project root."
}

$arguments = @(
  "-NoProfile",
  "-ExecutionPolicy",
  "Bypass",
  "-File",
  $launcher,
  "-WebPort",
  "$WebPort",
  "-DbPort",
  "$DbPort",
  "-DbPassword",
  $DbPassword
)

if ($SkipInstall) {
  $arguments += "-SkipInstall"
}

if ($UseDocker) {
  $arguments += "-UseDocker"
}

& powershell @arguments
