@echo off
REM Script para fazer push do CreatorHub para GitHub
REM Autor: Seu Nome
REM Data: 15/11/2025

cd C:\CreatorHub

echo ========================================
echo     CREATORHUB - GITHUB PUSH
echo ========================================
echo.

REM Pedir informações do usuário
set /p GITHUB_USER="Digite seu usuário do GitHub: "
set /p REPO_NAME="Digite o nome do repositório (padrão: creatorhub): "

if "%REPO_NAME%"=="" set REPO_NAME=creatorhub

REM Verificar se o repositório remote já existe
git remote | findstr /i "origin" >nul
if %errorlevel%==0 (
    echo.
    echo [OK] Remote 'origin' já configurado
) else (
    echo.
    echo [CONFIGURANDO] Remote origin...
    git remote add origin https://github.com/%GITHUB_USER%/%REPO_NAME%.git
)

REM Renomear branch para main (se necessário)
echo [VERIFICANDO] Branch...
git branch | findstr /i "main" >nul
if %errorlevel%==0 (
    echo [OK] Branch main já existe
) else (
    echo [RENOMEANDO] Branch para main...
    git branch -M main
)

REM Fazer push
echo.
echo [ENVIANDO] Código para GitHub...
echo.
git push -u origin main

if %errorlevel%==0 (
    echo.
    echo ========================================
    echo ✓ SUCESSO! Código enviado para:
    echo https://github.com/%GITHUB_USER%/%REPO_NAME%
    echo ========================================
) else (
    echo.
    echo ========================================
    echo ✗ ERRO ao fazer push!
    echo Verifique sua conexão de internet
    echo e suas credenciais do GitHub
    echo ========================================
)

pause
