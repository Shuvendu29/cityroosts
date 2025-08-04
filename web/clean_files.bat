@echo off
echo import React from 'react'; > temp_content.txt
echo const Component = () =^> ^<div^>Placeholder^</div^>; >> temp_content.txt
echo export default Component; >> temp_content.txt

copy temp_content.txt "src\pages\HomeClean.tsx" /Y
copy temp_content.txt "src\pages\HomePageNew.tsx" /Y  
copy temp_content.txt "src\pages\LoginPageClean.tsx" /Y
copy temp_content.txt "src\pages\LoginPageFixed.tsx" /Y
copy temp_content.txt "src\pages\LoginPageNew.tsx" /Y

del temp_content.txt
echo Files cleaned successfully!
