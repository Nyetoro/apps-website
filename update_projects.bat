@echo off
cd "c:\Users\TOSHIBA\Desktop\apps website\pages"
for /L %%i in (2,1,30) do (
    echo Updating project-%%i.html
    copy project-1.html project-%%i.html
)
echo All project pages updated with dark mode support!