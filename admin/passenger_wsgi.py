import sys, os

# Define o caminho para a pasta atual
INTERP = sys.executable
if sys.executable != INTERP:
    os.execl(INTERP, INTERP, *sys.argv)

sys.path.append(os.getcwd())

# Importa o 'app' do seu arquivo 'app.py'
# O 'application' é o nome que a Hostinger exige para rodar
from app import app as application