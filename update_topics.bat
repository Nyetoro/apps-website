@echo off
cd "c:\Users\TOSHIBA\Desktop\apps website\pages"
for /L %%i in (2,1,20) do (
    echo Updating topic-%%i.html
    copy topic-1.html topic-%%i.html
)
echo All topic pages updated with dark mode support!