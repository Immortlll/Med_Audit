@echo off
setlocal
cd /d "%~dp0"

set "NODE_EXE=H:\dev-env\node20\node-v20.19.5-win-x64\node.exe"
set "NEXT_BIN=%CD%\node_modules\next\dist\bin\next"
set "NODE_ENV=development"
set "NEXT_TELEMETRY_DISABLED=1"

if not exist "%NODE_EXE%" (
  echo Node.js not found:
  echo %NODE_EXE%
  pause
  exit /b 1
)

if not exist "%NEXT_BIN%" (
  echo Next.js not found:
  echo %NEXT_BIN%
  echo Run pnpm install first, then start again.
  pause
  exit /b 1
)

echo Starting local preview...
echo URL: http://localhost:3023
echo.
"%NODE_EXE%" "%NEXT_BIN%" dev -p 3023 -H localhost

echo.
echo Server stopped.
pause
