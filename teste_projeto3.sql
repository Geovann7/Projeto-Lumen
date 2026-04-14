CREATE DATABASE teste_projeto3;
USE teste_projeto3; 
CREATE TABLE usuario (
  id_usuario int NOT NULL AUTO_INCREMENT,
  nome_usuario varchar(25) NOT NULL,
  sobrenome_usuario varchar(25) NOT NULL,
  matricula_usuario varchar(20) NOT NULL,
  curso_usuario varchar(50) NOT NULL,
  telefone_usuario varchar(15) NOT NULL,
  email_usuario varchar(255) NOT NULL,
  senha_usuario varchar(255) NOT NULL,
  data_usuario datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_usuario)
);
SELECT * FROM usuario;


CREATE TABLE metas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    titulo VARCHAR(200) NOT NULL,
    descricao TEXT,
    data_meta DATE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

SELECT * FROM metas;