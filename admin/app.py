import os
from flask import Flask, render_template, request, redirect, url_for, send_file
from flask_sqlalchemy import SQLAlchemy
import pandas as pd
from datetime import datetime

# Configuração Inicial
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///escola.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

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
    
    data_cadastro = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'Nome': self.nome,
            # Para lista de presença simples, retornamos apenas o nome. 
            # Dados completos podem ser adicionados se precisar de outro relatório.
        }

# Cria o banco de dados se não existir
with app.app_context():
    db.create_all()

# --- ROTAS ---

@app.route('/')
def index():
    query = request.args.get('q')
    if query:
        alunos = Aluno.query.filter(Aluno.nome.ilike(f'%{query}%')).all()
    else:
        alunos = Aluno.query.order_by(Aluno.nome).all()
    return render_template('index.html', alunos=alunos)

@app.route('/novo', methods=['GET', 'POST'])
def novo_aluno():
    if request.method == 'POST':
        novo = Aluno(
            nome=request.form['nome'],
            data_nascimento=request.form['data_nascimento'],
            telefone_contato=request.form['telefone_contato'],
            endereco=request.form['endereco'],
            cep=request.form['cep'],
            cpf_certidao=request.form['cpf_certidao'],
            
            resp1_nome=request.form['resp1_nome'],
            resp1_tel=request.form['resp1_tel'],
            resp1_trabalho=request.form['resp1_trabalho'],
            resp1_tel_trabalho=request.form['resp1_tel_trabalho'],
            
            resp2_nome=request.form['resp2_nome'],
            resp2_tel=request.form['resp2_tel'],
            resp2_trabalho=request.form['resp2_trabalho'],
            resp2_tel_trabalho=request.form['resp2_tel_trabalho'],
            
            instrumento=request.form['instrumento'],
            periodo=request.form['periodo'],
            dia_aula=request.form['dia_aula']
        )
        db.session.add(novo)
        db.session.commit()
        return redirect(url_for('index'))
    return render_template('form.html', aluno=None, titulo="Nova Matrícula")

@app.route('/aluno/<int:id>')
def ver_aluno(id):
    aluno = Aluno.query.get_or_404(id)
    return render_template('form.html', aluno=aluno, readonly=True, titulo="Ficha do Aluno")

@app.route('/aluno/<int:id>/editar', methods=['GET', 'POST'])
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
        
        db.session.commit()
        return redirect(url_for('index'))
    return render_template('form.html', aluno=aluno, titulo="Editar Aluno")

@app.route('/aluno/<int:id>/deletar')
def deletar_aluno(id):
    aluno = Aluno.query.get_or_404(id)
    db.session.delete(aluno)
    db.session.commit()
    return redirect(url_for('index'))

@app.route('/exportar', methods=['GET', 'POST'])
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

    return render_template('exportar.html')

if __name__ == '__main__':
    app.run(debug=True, host='127.0.0.1', port=5000)