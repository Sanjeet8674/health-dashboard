@echo off
echo Check Status... > git_debug.log
git status >> git_debug.log 2>&1
echo. >> git_debug.log
echo Check Remote... >> git_debug.log
git remote -v >> git_debug.log 2>&1
echo. >> git_debug.log
echo Pushing... >> git_debug.log
git push -u origin main >> git_debug.log 2>&1
