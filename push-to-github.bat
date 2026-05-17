@echo off
cd /d "%~dp0"
echo Pushing to https://github.com/xovedika/portfolio.git > deploy-result.txt

if exist "..\vedika-netflix-portfolio\src\index.css" (
  copy /Y "..\vedika-netflix-portfolio\src\index.css" "netflix\src\index.css" >> deploy-result.txt 2>&1
)

if not exist .git (
  git init >> deploy-result.txt 2>&1
)

git remote remove origin 2>nul
git remote add origin https://github.com/xovedika/portfolio.git >> deploy-result.txt 2>&1

git add -A >> deploy-result.txt 2>&1
git commit -m "Add multiverse and Netflix-style portfolio sites" >> deploy-result.txt 2>&1
git branch -M main >> deploy-result.txt 2>&1
git push -u origin main >> deploy-result.txt 2>&1

echo. >> deploy-result.txt
echo If push failed, sign in: gh auth login >> deploy-result.txt
type deploy-result.txt
pause
