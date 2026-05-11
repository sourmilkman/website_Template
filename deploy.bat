@echo off
set "PROJECT_DIR=%~dp0"

powershell.exe -NoExit -ExecutionPolicy Bypass -Command "Set-Location -LiteralPath '%PROJECT_DIR%'; .\deploy.ps1"
