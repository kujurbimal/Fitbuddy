@echo off
echo ==================================================
echo    🚀 Ultimate Fitness App - Setup & Deployment
echo ==================================================
echo.

:: Step 1: Check for Node.js
echo Checking Node.js installation...
node -v >nul 2>&1
IF ERRORLEVEL 1 (
    echo ❌ Node.js is not installed.
    echo 👉 Please install it from https://nodejs.org/ and re-run this script.
    pause
    exit /b
)
echo ✅ Node.js found.
echo.

:: Step 2: Install dependencies
echo Installing required dependencies...
npm install
npm install react-plotly.js plotly.js gh-pages --save-dev
if %errorlevel% neq 0 (
    echo ❌ npm install failed.
    pause
    exit /b
)
echo ✅ Dependencies installed successfully.
echo.

:: Step 3: Build the React app
echo Building the app...
npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed.
    pause
    exit /b
)
echo ✅ Build completed.
echo.

:: Step 4: Deploy to GitHub Pages
echo Deploying to GitHub Pages...
npm run deploy
if %errorlevel% neq 0 (
    echo ❌ Deployment failed.
    pause
    exit /b
)
echo ✅ Deployed successfully!
echo.

echo ==================================================
echo 🌐 Your app should now be live at:
echo https://kujurbimal.github.io/ultimate-fitness-app/
echo ==================================================
pause
