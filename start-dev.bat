@echo off
echo 🏠 Starting CityRoosts Development Environment
echo ================================================

REM Check if we're in the right directory
if not exist "web" (
    echo ❌ Please run this from the CityRoosts root directory
    pause
    exit /b 1
)

echo 📦 Checking dependencies...

REM Start web development server
echo 🌐 Starting Web Application...
cd web
start "CityRoosts Web" cmd /k "npm start"
cd ..

echo ✅ Development servers starting...
echo.
echo 📱 Web App will be available at: http://localhost:3000
echo 🔥 Make sure to configure Firebase before testing authentication
echo.
echo Press any key to continue...
pause
