@echo off
echo Git Version: > init_debug.txt
git --version >> init_debug.txt 2>&1
echo. >> init_debug.txt
echo Initializing Git... >> init_debug.txt
git init >> init_debug.txt 2>&1
echo. >> init_debug.txt
echo Directory Listing: >> init_debug.txt
dir /a >> init_debug.txt 2>&1
