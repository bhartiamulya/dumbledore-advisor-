@echo off
echo ========================================
echo   Dumbledore Advisor Setup Script
echo ========================================
echo.

echo [1/3] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo Dependencies installed successfully!
echo.

echo [2/3] Creating .env file...
if exist .env (
    echo .env file already exists. Skipping...
) else (
    copy .env.example .env
    echo .env file created!
    echo.
    echo IMPORTANT: Please edit .env and add your Gemini API key
    echo Get your key from: https://makersuite.google.com/app/apikey
)
echo.

echo [3/3] Setup complete!
echo.
echo ========================================
echo   Next Steps:
echo ========================================
echo 1. Edit .env file and add your API key
echo 2. Run: npm start
echo 3. Open http://localhost:3000
echo.
echo For detailed instructions, see QUICKSTART.md
echo.
pause
