# run_streamlit.bat - Script pour lancer l'application Streamlit
@echo off
echo 🚀 Démarrage de l'application Streamlit...
echo.
echo 📚 Interface de gestion de la bibliothèque
echo 🌐 L'application sera accessible sur http://localhost:8501
echo.
echo Assurez-vous que l'API Express.js est démarrée sur http://localhost:3000
echo.

REM Installer les dépendances si nécessaire
pip install -r requirements.txt

REM Lancer Streamlit
streamlit run app_streamlit.py --server.port 8501 --server.address localhost

pause