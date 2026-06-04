@echo off
echo 🧪 Starting AI PR Reviewer Extension Local Testing...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js is available

REM Navigate to backend directory
cd /d "%~dp0backend"

echo 📦 Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed

REM Copy test version
echo 📋 Setting up test version...
copy /Y "src\index-test.ts" "src\index.ts" >nul
if %errorlevel% neq 0 (
    echo ❌ Failed to copy test file
    pause
    exit /b 1
)

echo ✅ Test version configured

REM Install Azure Functions Core Tools if not present
func --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 📥 Installing Azure Functions Core Tools...
    call npm install -g azure-functions-core-tools@4 --unsafe-perm true
    if %errorlevel% neq 0 (
        echo ⚠️  Azure Functions Core Tools installation failed
        echo 🔄 Falling back to Express test server...
        goto :express_server
    )
)

echo ✅ Azure Functions Core Tools available

echo 🚀 Starting Azure Functions runtime...
echo.
echo 📊 Once started, test with:
echo    Health: curl http://localhost:7071/api/health
echo    Webhook: curl -X POST http://localhost:7071/api/webhook/pr-review -H "Content-Type: application/json" -d @../test-payload.json
echo.
echo Press Ctrl+C to stop the server
echo.

call func start
goto :end

:express_server
echo 📦 Installing Express for test server...
call npm install --save-dev express @types/express
if %errorlevel% neq 0 (
    echo ❌ Failed to install Express
    pause
    exit /b 1
)

echo 🚀 Starting Express test server...
echo.
echo 📊 Once started, test with:
echo    Health: curl http://localhost:7071/api/health
echo    Webhook: curl -X POST http://localhost:7071/api/webhook/pr-review -H "Content-Type: application/json" -d @../test-payload.json
echo.
echo Press Ctrl+C to stop the server
echo.

node test-server.js

:end
echo.
echo 🏁 Server stopped
pause
