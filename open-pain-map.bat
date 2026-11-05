@echo off
rem 双击此文件：启动本地服务器并自动在浏览器中打开页面（首次运行前需已执行 npm install）
cd /d "%~dp0"
npm run dev -- --open
pause
