
@echo off
echo Starting College ERP...
if not exist node_modules (
    call npm install
)
call npm start
pause
