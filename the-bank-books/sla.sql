CREATE DATABASE IF NOT EXISTS bd_arquivo_tcc
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE bd_arquivo_tcc;

CREATE TABLE cursos (
    id_curso INT AUTO_INCREMENT PRIMARY KEY,
    nome_curso VARCHAR(150) NOT NULL
);

CREATE TABLE turmas (
    id_turma INT AUTO_INCREMENT PRIMARY KEY,
    nome_turma VARCHAR(100) NOT NULL,
    ano INT NOT NULL,
    id_curso INT NOT NULL,
    FOREIGN KEY (id_curso) REFERENCES cursos(id_curso)
);

CREATE TABLE tccs (
    id_tcc INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    resumo TEXT,
    autor VARCHAR(255) NOT NULL,
    orientador VARCHAR(150),
    ano_publicacao YEAR,
    id_turma INT,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_turma) REFERENCES turmas(id_turma)
);

CREATE TABLE arquivos (
    id_arquivo INT AUTO_INCREMENT PRIMARY KEY,
    nome_arquivo VARCHAR(255) NOT NULL,
    caminho_arquivo VARCHAR(500) NOT NULL,
    tamanho BIGINT,
    data_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_tcc INT NOT NULL,
    FOREIGN KEY (id_tcc) REFERENCES tccs(id_tcc) ON DELETE CASCADE
);

CREATE TABLE usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO cursos (nome_curso) VALUES
('Informática'),
('Administração');
