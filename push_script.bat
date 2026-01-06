@echo off
echo Adding files... > push_final_log.txt
git add . >> push_final_log.txt 2>&1
echo. >> push_final_log.txt

echo Committing... >> push_final_log.txt
git commit -m "Initial commit" >> push_final_log.txt 2>&1
echo. >> push_final_log.txt

echo Branch naming... >> push_final_log.txt
git branch -M main >> push_final_log.txt 2>&1
echo. >> push_final_log.txt

echo Setting remote... >> push_final_log.txt
git remote remove origin >> push_final_log.txt 2>&1
git remote add origin https://github.com/Sanjeet8674/health-dashboard >> push_final_log.txt 2>&1
echo. >> push_final_log.txt

echo Pushing... >> push_final_log.txt
git push -u origin main >> push_final_log.txt 2>&1
