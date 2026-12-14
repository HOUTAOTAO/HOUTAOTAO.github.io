@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo   Ice Beans - Liquid Cooling Site  (local preview)
echo ---------------------------------------------------
where python >nul 2>nul
if %errorlevel%==0 (
    python serve.py %1
    goto :end
)
where py >nul 2>nul
if %errorlevel%==0 (
    py serve.py %1
    goto :end
)
echo   Python not found. Please install Python 3 first,
echo   or open index.html directly in your browser.
echo.
pause
:end
