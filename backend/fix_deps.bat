@echo off
cd /d %~dp0
.venv\Scripts\activate
pip uninstall django -y
pip install django==4.2.8
echo Django version fixed to 4.2.8
