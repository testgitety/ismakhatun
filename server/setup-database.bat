@echo off
echo ========================================
echo Portfolio Database Setup
echo ========================================
echo.

REM Check if PostgreSQL is installed
where psql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: PostgreSQL is not installed or not in PATH
    echo Please install PostgreSQL from: https://www.postgresql.org/download/windows/
    echo.
    pause
    exit /b 1
)

echo PostgreSQL found!
echo.

REM Prompt for PostgreSQL password
set /p DB_PASSWORD="Enter PostgreSQL password for user 'postgres': "
echo.

echo Creating database 'portfolio_db'...
psql -U postgres -c "CREATE DATABASE portfolio_db;" 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ Database created successfully!
) else (
    echo ℹ Database might already exist, continuing...
)
echo.

echo Running database schema...
cd /d "%~dp0"
psql -U postgres -d portfolio_db -f models\schema.sql
if %ERRORLEVEL% EQU 0 (
    echo ✓ Schema applied successfully!
) else (
    echo ✗ Failed to apply schema
    pause
    exit /b 1
)
echo.

echo Updating .env file with your password...
powershell -Command "(Get-Content .env) -replace 'DB_PASSWORD=.*', 'DB_PASSWORD=%DB_PASSWORD%' | Set-Content .env"
echo ✓ .env updated!
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo You can now start the backend server with:
echo   npm run dev
echo.
pause
