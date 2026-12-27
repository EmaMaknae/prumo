CREATE DATABASE IF NOT EXISTS prumo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE prumo;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  cargo VARCHAR(100) NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NULL,
  telefone VARCHAR(30) NULL,
  empresa VARCHAR(120) NULL,
  status ENUM('ativo','inativo','prospecto') NOT NULL DEFAULT 'ativo',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_clientes_status (status)
);

CREATE TABLE IF NOT EXISTS funcionarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NULL,
  cargo VARCHAR(100) NULL,
  departamento VARCHAR(100) NULL,
  data_admissao DATE NULL,
  status ENUM('ativo','ferias','afastado','desligado') NOT NULL DEFAULT 'ativo',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_func_status (status)
);

-- Dados de exemplo (opcional): remova se não quiser
INSERT INTO clientes (nome, email, telefone, empresa, status, criado_em) VALUES
('Marina Duarte','marina@lumina.com.br','(11) 98888-1001','Lumina Design','ativo', NOW() - INTERVAL 5 MONTH),
('Rafael Nogueira','rafael@nogueira.com','(21) 97777-2002','Nogueira & Filhos','ativo', NOW() - INTERVAL 4 MONTH),
('Camila Torres','camila@vertice.io','(31) 96666-3003','Vértice Tech','prospecto', NOW() - INTERVAL 3 MONTH),
('Eduardo Prado','edu@pradologistica.com','(41) 95555-4004','Prado Logística','inativo', NOW() - INTERVAL 3 MONTH),
('Beatriz Lima','bia@limaarq.com','(51) 94444-5005','Lima Arquitetura','ativo', NOW() - INTERVAL 2 MONTH),
('Tiago Mendes','tiago@mendescafe.com','(61) 93333-6006','Mendes Café','ativo', NOW() - INTERVAL 1 MONTH),
('Helena Souza','helena@souzaadv.com','(71) 92222-7007','Souza Advocacia','prospecto', NOW() - INTERVAL 1 MONTH),
('Otávio Ramos','otavio@ramos.com','(81) 91111-8008','Ramos Engenharia','ativo', NOW());

INSERT INTO funcionarios (nome, email, cargo, departamento, data_admissao, status) VALUES
('Larissa Campos','larissa@prumo.com','Analista financeira','Financeiro','2021-03-15','ativo'),
('Bruno Azevedo','bruno@prumo.com','Desenvolvedor','Tecnologia','2022-07-01','ativo'),
('Patrícia Gomes','patricia@prumo.com','Gerente comercial','Comercial','2019-11-20','ferias'),
('Henrique Dias','henrique@prumo.com','Atendimento','Suporte','2023-02-06','ativo'),
('Júlia Farias','julia@prumo.com','Designer','Tecnologia','2024-01-10','afastado');
