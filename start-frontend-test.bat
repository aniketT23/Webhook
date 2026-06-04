@echo off
echo 🌐 Starting Frontend Test Server...
echo.

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Python is available
    echo 🚀 Starting Python HTTP server on port 8080...
    echo 📱 Open your browser to: http://localhost:8080/src/hub/hub.html
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8080
    goto :end
)

REM Check if Node.js and live-server are available
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Neither Python nor Node.js is available
    echo Please install Python or Node.js to run the test server
    pause
    exit /b 1
)

REM Check if live-server is installed
live-server --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 📥 Installing live-server...
    call npm install -g live-server
    if %errorlevel% neq 0 (
        echo ❌ Failed to install live-server
        echo 🔄 Falling back to simple file serving...
        echo.
        echo 📁 Please manually open: src\hub\hub.html in your browser
        echo 💡 Or use any other HTTP server to serve the files
        pause
        exit /b 1
    )
)

echo ✅ live-server is available
echo 🚀 Starting live-server on port 8080...
echo 📱 Browser will open automatically to the configuration hub
echo.
echo Press Ctrl+C to stop the server
echo.

call live-server --port=8080 --entry-file=src/hub/hub.html

:end
echo.
echo 🏁 Frontend server stopped
pause
