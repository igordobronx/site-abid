import os
from flask import Flask, render_template, request, redirect, url_for, send_file
from flask import session, flash
from flask_sqlalchemy import SQLAlchemy
import pandas as pd
from datetime import datetime
from functools import wraps
from sqlalchemy import text
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import timedelta

# Configuração Inicial
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///escola.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
# Configuração de Segurança de Sessão
app.secret_key = os.environ.get('SECRET_KEY', 't(c)a1c2m3j4p5d6g7b8r9r10')
app.config['PERMANENT_SESSION_LIFETIME'] = timedelta(minutes=30) # Desloga após 30 min inativo
app.config['SESSION_COOKIE_SECURE'] = True  # Só envia cookie se tiver HTTPS (Cadeado)
app.config['SESSION_COOKIE_HTTPONLY'] = True # Impede que JavaScript roube o cookie
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax' # Protege contra links maliciosos externos

db = SQLAlchemy(app)

# Simple session-based auth: credentials via env or defaults
ADMIN_USER = os.environ.get('ADMIN_USER', 'abidsolidario')
ADMIN_HASH = os.environ.get('ADMIN_HASH', 'scrypt:32768:8:1$geLIM2ks5yFvVnvO$75074eeebb4168098432aab90cfb9169c0e48c75424027b3972ceb06e7d05b1f524ebf2ed8e3a371ea0d5c992868985d8b43dd12fe96d31d1f00712724f16553') # Vamos gerar o seu hash real abaixo
@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        user = request.form.get('username')
        pwd = request.form.get('password')
        
        # Verifica se o usuário bate E se a senha bate com o Hash
        if user == ADMIN_USER and check_password_hash(ADMIN_HASH, pwd):
            session.permanent = True # Ativa o tempo limite de 30 min
            session['logged_in'] = True
            flash('Login realizado com sucesso.', 'success')
            return redirect(url_for('index'))
            
        flash('Credenciais inválidas.', 'danger')
    return render_template('login.html')

# --- MODELO DO BANCO DE DADOS ---
class Aluno(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False)
    
    # Novos Dados do Aluno
    data_nascimento = db.Column(db.String(10)) # Formato DD/MM/AAAA
    telefone_contato = db.Column(db.String(20))
    endereco = db.Column(db.String(200))
    cep = db.Column(db.String(10))
    cpf_certidao = db.Column(db.String(50))

    # Responsáveis
    resp1_nome = db.Column(db.String(100))
    resp1_tel = db.Column(db.String(20))
    resp1_trabalho = db.Column(db.String(100)) # Novo
    resp1_tel_trabalho = db.Column(db.String(20)) # Novo
    
    resp2_nome = db.Column(db.String(100))
    resp2_tel = db.Column(db.String(20))
    resp2_trabalho = db.Column(db.String(100)) # Novo
    resp2_tel_trabalho = db.Column(db.String(20)) # Novo
    
    # Matrícula
    instrumento = db.Column(db.String(50), nullable=False) 
    periodo = db.Column(db.String(20), nullable=False)     
    dia_aula = db.Column(db.String(20), nullable=False)    
    professor = db.Column(db.String(120))
    
    data_cadastro = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'Nome': self.nome,
            # Para lista de presença simples, retornamos apenas o nome. 
            # Dados completos podem ser adicionados se precisar de outro relatório.
        }

# Models for configurable options
class Curso(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), unique=True, nullable=False)

class Periodo(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(50), unique=True, nullable=False)

class DiaAula(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(50), unique=True, nullable=False)

class Professor(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(120), unique=True, nullable=False)

# Cria o banco de dados se não existir
with app.app_context():
    db.create_all()

    # Seed defaults if empty
    if not Curso.query.first():
        for nome in ['Teclado', 'Violão', 'Bateria', 'Violino']:
            db.session.add(Curso(nome=nome))
    if not Periodo.query.first():
        for nome in ['Matutino', 'Vespertino']:
            db.session.add(Periodo(nome=nome))
    if not DiaAula.query.first():
        for nome in ['Terça', 'Quinta']:
            db.session.add(DiaAula(nome=nome))
    db.session.commit()
    # Ensure new column exists (SQLite simple ALTER if needed)
    try:
        # Use SQLAlchemy text() for portable execution and fetch PRAGMA info
        res = db.session.execute(text("PRAGMA table_info('aluno');"))
        cols = [row[1] for row in res.fetchall()]
        if 'professor' not in cols:
            db.session.execute(text("ALTER TABLE aluno ADD COLUMN professor VARCHAR(120);"))
            db.session.commit()
    except Exception as e:
        # Print to console so user can see why the migration failed
        print("Warning: could not ensure 'professor' column exists:", e)

# Simple login required decorator (define before routes)
def login_required(f):
    @wraps(f)
    def wrapped(*args, **kwargs):
        if not session.get('logged_in'):
            return redirect(url_for('login'))
        return f(*args, **kwargs)
    return wrapped

# --- ROTAS ---

@app.route('/')
@login_required
def index():
    query = request.args.get('q')
    if query:
        alunos = Aluno.query.filter(Aluno.nome.ilike(f'%{query}%')).all()
    else:
        alunos = Aluno.query.order_by(Aluno.nome).all()
    return render_template('index.html', alunos=alunos)


@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        user = request.form.get('username')
        pwd = request.form.get('password')
        if user == ADMIN_USER and pwd == ADMIN_PASS:
            session['logged_in'] = True
            flash('Login realizado com sucesso.', 'success')
            return redirect(url_for('index'))
        flash('Credenciais inválidas.', 'danger')
    return render_template('login.html')


@app.route('/logout')
def logout():
    session.pop('logged_in', None)
    return redirect(url_for('login'))

@app.route('/novo', methods=['GET', 'POST'])
@login_required
def novo_aluno():
    if request.method == 'POST':
        novo = Aluno(
            nome=request.form['nome'],
            data_nascimento=request.form.get('data_nascimento'),
            telefone_contato=request.form.get('telefone_contato'),
            endereco=request.form.get('endereco'),
            cep=request.form.get('cep'),
            cpf_certidao=request.form.get('cpf_certidao'),

            resp1_nome=request.form.get('resp1_nome'),
            resp1_tel=request.form.get('resp1_tel'),
            resp1_trabalho=request.form.get('resp1_trabalho'),
            resp1_tel_trabalho=request.form.get('resp1_tel_trabalho'),

            resp2_nome=request.form.get('resp2_nome'),
            resp2_tel=request.form.get('resp2_tel'),
            resp2_trabalho=request.form.get('resp2_trabalho'),
            resp2_tel_trabalho=request.form.get('resp2_tel_trabalho'),

            instrumento=request.form.get('instrumento'),
            periodo=request.form.get('periodo'),
            dia_aula=request.form.get('dia_aula'),
            professor=request.form.get('professor')
        )
        db.session.add(novo)
        db.session.commit()
        return redirect(url_for('index'))

    instrumentos = [c.nome for c in Curso.query.order_by(Curso.nome).all()]
    dias = [d.nome for d in DiaAula.query.order_by(DiaAula.nome).all()]
    periodos = [p.nome for p in Periodo.query.order_by(Periodo.nome).all()]
    professores = [pf.nome for pf in Professor.query.order_by(Professor.nome).all()]
    return render_template('form.html', aluno=None, titulo="Nova Matrícula", instrumentos=instrumentos, dias=dias, periodos=periodos, professores=professores)

@app.route('/aluno/<int:id>')
@login_required
def ver_aluno(id):
    aluno = Aluno.query.get_or_404(id)
    instrumentos = [c.nome for c in Curso.query.order_by(Curso.nome).all()]
    dias = [d.nome for d in DiaAula.query.order_by(DiaAula.nome).all()]
    periodos = [p.nome for p in Periodo.query.order_by(Periodo.nome).all()]
    professores = [pf.nome for pf in Professor.query.order_by(Professor.nome).all()]
    return render_template('form.html', aluno=aluno, readonly=True, titulo="Ficha do Aluno", instrumentos=instrumentos, dias=dias, periodos=periodos, professores=professores)

@app.route('/aluno/<int:id>/editar', methods=['GET', 'POST'])
@login_required
def editar_aluno(id):
    aluno = Aluno.query.get_or_404(id)
    if request.method == 'POST':
        aluno.nome = request.form['nome']
        aluno.data_nascimento = request.form['data_nascimento']
        aluno.telefone_contato = request.form['telefone_contato']
        aluno.endereco = request.form['endereco']
        aluno.cep = request.form['cep']
        aluno.cpf_certidao = request.form['cpf_certidao']
        
        aluno.resp1_nome = request.form['resp1_nome']
        aluno.resp1_tel = request.form['resp1_tel']
        aluno.resp1_trabalho = request.form['resp1_trabalho']
        aluno.resp1_tel_trabalho = request.form['resp1_tel_trabalho']
        
        aluno.resp2_nome = request.form['resp2_nome']
        aluno.resp2_tel = request.form['resp2_tel']
        aluno.resp2_trabalho = request.form['resp2_trabalho']
        aluno.resp2_tel_trabalho = request.form['resp2_tel_trabalho']
        
        aluno.instrumento = request.form['instrumento']
        aluno.periodo = request.form['periodo']
        aluno.dia_aula = request.form['dia_aula']
        aluno.professor = request.form.get('professor')
        
        db.session.commit()
        return redirect(url_for('index'))
    instrumentos = [c.nome for c in Curso.query.order_by(Curso.nome).all()]
    dias = [d.nome for d in DiaAula.query.order_by(DiaAula.nome).all()]
    periodos = [p.nome for p in Periodo.query.order_by(Periodo.nome).all()]
    professors = [pf.nome for pf in Professor.query.order_by(Professor.nome).all()]
    return render_template('form.html', aluno=aluno, titulo="Editar Aluno", instrumentos=instrumentos, dias=dias, periodos=periodos, professores=professors)

@app.route('/aluno/<int:id>/deletar')
@login_required
def deletar_aluno(id):
    aluno = Aluno.query.get_or_404(id)
    db.session.delete(aluno)
    db.session.commit()
    return redirect(url_for('index'))

@app.route('/exportar', methods=['GET', 'POST'])
@login_required
def exportar():
    if request.method == 'POST':
        inst = request.form.get('instrumento')
        per = request.form.get('periodo')
        dia = request.form.get('dia_aula')

        query = Aluno.query
        nome_arquivo_partes = ["Lista"]

        if inst and inst != 'Todos':
            query = query.filter_by(instrumento=inst)
            nome_arquivo_partes.append(inst)
        if dia and dia != 'Todos':
            query = query.filter_by(dia_aula=dia)
            nome_arquivo_partes.append(dia)
        if per and per != 'Todos':
            query = query.filter_by(periodo=per)
            nome_arquivo_partes.append(per)
            
        # Ordenar por nome para facilitar a chamada
        alunos = query.order_by(Aluno.nome).all()
        
        if not alunos:
             return "<h1>Nenhum aluno encontrado nesta turma.</h1><a href='/exportar'>Voltar</a>"

        # Gera Excel para Lista de Presença
        data = [{'Nome do Aluno': a.nome} for a in alunos]
        df = pd.DataFrame(data)
        
        # Cria colunas para datas de presença (em branco para preencher)
        for i in range(1, 11): # 10 aulas
            df[f'Data __/__'] = ''
        
        # Campo de observação
        df['Observações'] = ''

        nome_final = "_".join(nome_arquivo_partes) + ".xlsx"
        filepath = os.path.join(os.getcwd(), nome_final)
        
        df.to_excel(filepath, index=False)
        return send_file(filepath, as_attachment=True)

    instrumentos = [c.nome for c in Curso.query.order_by(Curso.nome).all()]
    dias = [d.nome for d in DiaAula.query.order_by(DiaAula.nome).all()]
    periodos = [p.nome for p in Periodo.query.order_by(Periodo.nome).all()]
    return render_template('exportar.html', instrumentos=instrumentos, dias=dias, periodos=periodos)


@app.route('/settings', methods=['GET', 'POST'])
@login_required
def settings():
    # Manage Cursos, Periodos, Dias e Professores
    if request.method == 'POST':
        tipo = request.form.get('tipo')
        valor = request.form.get('valor')
        if tipo and valor:
            if tipo == 'curso':
                db.session.add(Curso(nome=valor))
            elif tipo == 'periodo':
                db.session.add(Periodo(nome=valor))
            elif tipo == 'dia':
                db.session.add(DiaAula(nome=valor))
            elif tipo == 'professor':
                db.session.add(Professor(nome=valor))
            db.session.commit()
        return redirect(url_for('settings'))

    cursos = Curso.query.order_by(Curso.nome).all()
    periodos = Periodo.query.order_by(Periodo.nome).all()
    dias = DiaAula.query.order_by(DiaAula.nome).all()
    professores = Professor.query.order_by(Professor.nome).all()
    return render_template('settings.html', cursos=cursos, periodos=periodos, dias=dias, professores=professores)


@app.route('/settings/delete/<tipo>/<int:item_id>', methods=['POST'])
@login_required
def delete_setting(tipo, item_id):
    # tipo: 'curso' | 'periodo' | 'dia' | 'professor'
    model_map = {
        'curso': Curso,
        'periodo': Periodo,
        'dia': DiaAula,
        'professor': Professor
    }
    Model = model_map.get(tipo)
    if not Model:
        flash('Tipo inválido para exclusão.', 'danger')
        return redirect(url_for('settings'))

    obj = Model.query.get(item_id)
    if not obj:
        flash('Item não encontrado.', 'warning')
        return redirect(url_for('settings'))

    try:
        db.session.delete(obj)
        db.session.commit()
        flash(f"{tipo.capitalize()} '{obj.nome}' removido com sucesso.", 'success')
    except Exception as e:
        db.session.rollback()
        flash(f'Erro ao excluir: {e}', 'danger')

    return redirect(url_for('settings'))

if __name__ == '__main__':
    app.run(debug=True, host='127.0.0.1', port=5000)