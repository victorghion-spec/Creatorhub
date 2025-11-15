@echo off
chcp 65001 >nul
title CreatorHub - Setup Automático
color 0A

echo.
echo ═══════════════════════════════════════════════════════════
echo   CreatorHub - Setup Automático
echo ═══════════════════════════════════════════════════════════
echo.
echo Este script está na pasta do projeto.
echo.
echo Para usar a versão na área de trabalho, execute:
echo   CRIAR_CREATORHUB.bat
echo.
pause

:: Redirecionar para o script principal
call "%~dp0..\Desktop\CRIAR_CREATORHUB.bat"

