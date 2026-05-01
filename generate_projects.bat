@echo off
cd "c:\Users\TOSHIBA\Desktop\apps website\pages"
for /L %%i in (8,1,30) do (
    echo Creating project-%%i.html
    copy project-7.html project-%%i.html
)
echo Done creating project pages 8-30