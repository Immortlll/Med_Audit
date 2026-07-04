param(
  [int]$WebPort = 3000,
  [int]$DbPort = 5432,
  [string]$DbPassword = "password",
  [switch]$SkipInstall,
  [switch]$UseDocker
)

$ErrorActionPreference = "Stop"

function Write-Step {
  param([string]$Message)
  Write-Host ""
  Write-Host "==> $Message" -ForegroundColor Cyan
}

function Test-Command {
  param([string]$Name)
  return [bool](Get-Command $Name -ErrorAction SilentlyContinue)
}

function Test-PortInUse {
  param([int]$Port)
  return [bool](Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue)
}

function Wait-Port {
  param(
    [string]$HostName,
    [int]$Port,
    [int]$TimeoutSeconds = 45
  )

  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  while ((Get-Date) -lt $deadline) {
    try {
      $client = [System.Net.Sockets.TcpClient]::new()
      $task = $client.ConnectAsync($HostName, $Port)
      if ($task.Wait(1000) -and $client.Connected) {
        $client.Close()
        return $true
      }
      $client.Close()
    } catch {
      Start-Sleep -Seconds 1
    }
  }
  return $false
}

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ProjectRoot

Write-Host "MedicalInsurance launcher" -ForegroundColor Green
Write-Host "Project root: $ProjectRoot"

Write-Step "Checking local tools"
if (-not (Test-Command "node")) {
  throw "Node.js was not found. Install Node.js 20 or 22 first: https://nodejs.org/"
}
if (-not (Test-Command "npm")) {
  throw "npm was not found. Please reinstall Node.js."
}
if (-not (Test-Command "npx")) {
  throw "npx was not found. Please reinstall Node.js."
}
$nodeVersion = node -v
$npmCmdInfo = Get-Command "npm.cmd" -ErrorAction SilentlyContinue
$npxCmdInfo = Get-Command "npx.cmd" -ErrorAction SilentlyContinue
$npmCmd = $null
$npxCmd = $null
if ($npmCmdInfo) {
  $npmCmd = $npmCmdInfo.Source
}
if ($npxCmdInfo) {
  $npxCmd = $npxCmdInfo.Source
}
if (-not $npmCmd) {
  $npmCmd = (Get-Command "npm" -ErrorAction Stop).Source
}
if (-not $npxCmd) {
  $npxCmd = (Get-Command "npx" -ErrorAction Stop).Source
}

$npmVersion = & $npmCmd -v
Write-Host "Node: $nodeVersion"
Write-Host "npm : $npmVersion"

Write-Step "Preparing .env"
$envPath = Join-Path $ProjectRoot ".env"
if (-not (Test-Path $envPath)) {
  $databaseEnabled = "false"
  if ($UseDocker) {
    $databaseEnabled = "true"
  }
  @"
DATABASE_URL="postgresql://postgres:$DbPassword@localhost:$DbPort/yibao"
DATABASE_ENABLED="$databaseEnabled"

DEEPSEEK_API_KEY=""
DEEPSEEK_MODEL="deepseek-v4-flash"

ENABLE_AGENT_REVIEW="false"
AGENT_API_KEY=""
AGENT_BASE_URL="https://api.openai-next.com"
AGENT_MODEL="gpt-5-mini"
AGENT_TIMEOUT_MS="12000"
AGENT_MAX_ITEMS="20"
"@ | Set-Content -Path $envPath -Encoding UTF8
  Write-Host "Created .env"
} else {
  Write-Host ".env already exists; keeping your current settings"
}

$env:DATABASE_URL = "postgresql://postgres:$DbPassword@localhost:$DbPort/yibao"
$env:DATABASE_ENABLED = "false"
if ($UseDocker) {
  $env:DATABASE_ENABLED = "true"
}
$env:ENABLE_AGENT_REVIEW = "false"
$env:AGENT_BASE_URL = "https://api.openai-next.com"
$env:AGENT_MODEL = "gpt-5-mini"
$env:AGENT_TIMEOUT_MS = "12000"
$env:AGENT_MAX_ITEMS = "20"
if (-not $env:NODE_OPTIONS) {
  $env:NODE_OPTIONS = "--max-old-space-size=4096"
}

if ($UseDocker) {
  Write-Step "Starting PostgreSQL"
  if (-not (Test-Command "docker")) {
    throw "Docker was not found. Install and start Docker Desktop first: https://www.docker.com/products/docker-desktop/"
  }
  docker info *> $null
  if ($LASTEXITCODE -ne 0) {
    throw "Docker is not running. Start Docker Desktop and run this script again."
  }

  $containerName = "yibao-postgres"
  $runningContainer = docker ps -q -f "name=^/$containerName$"
  $existingContainer = docker ps -aq -f "name=^/$containerName$"

  if ($runningContainer) {
    Write-Host "Database container is already running: $containerName"
  } elseif ($existingContainer) {
    docker start $containerName | Out-Host
    Write-Host "Started existing database container: $containerName"
  } else {
    if (Test-PortInUse $DbPort) {
      throw "Port $DbPort is already in use. Example: powershell -ExecutionPolicy Bypass -File .\start.ps1 -UseDocker -DbPort 5433"
    }
    docker run -d --name $containerName -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=$DbPassword -e POSTGRES_DB=yibao -p "${DbPort}:5432" postgres:16 | Out-Host
    Write-Host "Created database container: $containerName"
  }

  if (-not (Wait-Port -HostName "127.0.0.1" -Port $DbPort -TimeoutSeconds 60)) {
    throw "Database port $DbPort was not ready in 60 seconds. Check logs with: docker logs $containerName"
  }
} else {
  Write-Step "Using no-database demo mode"
  Write-Host "DATABASE_ENABLED=false; tasks and rules are stored in memory while the server runs."
}

Write-Step "Installing dependencies"
if ((Test-Path (Join-Path $ProjectRoot "node_modules")) -and $SkipInstall) {
  Write-Host "Skipped dependency install by parameter"
} elseif (Test-Path (Join-Path $ProjectRoot "node_modules")) {
  Write-Host "node_modules already exists; skipping npm install"
} else {
  & $npmCmd install
}

Write-Step "Generating Prisma Client"
& $npxCmd prisma generate
if ($UseDocker) {
  Write-Step "Syncing database"
  & $npxCmd prisma db push
}

Write-Step "Starting Next.js"
if (Test-PortInUse $WebPort) {
  $originalPort = $WebPort
  do {
    $WebPort += 1
  } while (Test-PortInUse $WebPort)
  Write-Host "Port $originalPort is busy; using $WebPort instead" -ForegroundColor Yellow
}

$env:PORT = "$WebPort"
Write-Host ""
Write-Host "Open: http://localhost:$WebPort" -ForegroundColor Green
Write-Host "Stop: press Ctrl+C in this window"
Write-Host ""
& $npmCmd run dev -- --port $WebPort
