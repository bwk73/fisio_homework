CREATE DATABASE IF NOT EXISTS fisio_homework_bd;
USE fisio_homework_bd;

CREATE TABLE user (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL, -- senhas de teste: fisioterapeutas e admin = admin123, pacientes = senha123
    role ENUM('patient', 'physio', 'admin') NOT NULL DEFAULT 'patient',
    crefito VARCHAR(20) DEFAULT NULL,
    physio_id INT DEFAULT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_physio FOREIGN KEY (physio_id) REFERENCES user(id) ON DELETE SET NULL
);

CREATE TABLE exercise (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    external_id INT DEFAULT NULL,
    source ENUM('WGER', 'manual') NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE protocol (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    occurred_at DATE NOT NULL,
    patient_id INT NOT NULL,
    physio_id INT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    archived_at DATETIME DEFAULT NULL,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_protocol_patient FOREIGN KEY (patient_id) REFERENCES user(id) ON DELETE CASCADE,
    CONSTRAINT fk_protocol_physio FOREIGN KEY (physio_id) REFERENCES user(id) ON DELETE CASCADE
);

CREATE TABLE protocol_exercise (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    protocol_id INT NOT NULL,
    exercise_id INT NOT NULL,
    series INT NOT NULL,
    reps INT NOT NULL,
    instructions TEXT,
    submission_date DATETIME DEFAULT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_protocol_exercise_protocol FOREIGN KEY (protocol_id) REFERENCES protocol(id) ON DELETE CASCADE,
    CONSTRAINT fk_protocol_exercise_exercise FOREIGN KEY (exercise_id) REFERENCES exercise(id) ON DELETE CASCADE
);

CREATE TABLE execution_record (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    protocol_exercise_id INT NOT NULL,
    performed_on DATE NOT NULL,
    completed BOOLEAN NOT NULL,
    pain INT NOT NULL CHECK (pain BETWEEN 0 AND 10),
    sent_at DATETIME DEFAULT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_execution_record_protocol_exercise FOREIGN KEY (protocol_exercise_id) REFERENCES protocol_exercise(id) ON DELETE CASCADE
);

-- Fisioterapeutas e admin primeiro (IDs 1, 2 e 3)
INSERT INTO user (name, email, password_hash, role, crefito, physio_id) VALUES
('Dr.João Oliveira', 'dr.joliveira@email.com', '$2b$10$fQ12Fw6Z8D/pP3wF7Vzg.O.btiqnE9GXNDFb9vVq6dEshEI3iJIUO', 'physio', 'crefito-123456', NULL),
('Dr.Maria Costa', 'dr.mcosta@email.com', '$2b$10$fQ12Fw6Z8D/pP3wF7Vzg.O.btiqnE9GXNDFb9vVq6dEshEI3iJIUO', 'physio', 'crefito-789012', NULL),
('Admin', 'admin@email.com', '$2b$10$fQ12Fw6Z8D/pP3wF7Vzg.O.btiqnE9GXNDFb9vVq6dEshEI3iJIUO', 'admin', NULL, NULL);

-- Pacientes depois (IDs 4, 5 e 6)
INSERT INTO user (name, email, password_hash, role, crefito, physio_id) VALUES
('Ana Silva', 'ana.silva@email.com', '$2b$10$jTIcJqok9gIeipaJHp4sR.jHnPNfZeNVgK2MekjcJHPL4IOEy0HsG', 'patient', NULL, 1),
('Carlos Souza', 'carlos.souza@email.com', '$2b$10$jTIcJqok9gIeipaJHp4sR.jHnPNfZeNVgK2MekjcJHPL4IOEy0HsG', 'patient', NULL, 2),
('Beatriz Santos', 'beatriz.santos@email.com', '$2b$10$jTIcJqok9gIeipaJHp4sR.jHnPNfZeNVgK2MekjcJHPL4IOEy0HsG', 'patient', NULL, 1);

INSERT INTO exercise (name, description, external_id, source) VALUES
('Exercício 1', 'Descrição do exercício 1', NULL, 'manual'),
('Exercício 2', 'Descrição do exercício 2', NULL, 'manual'),
('Exercício 3', 'Descrição do exercício 3', 3, 'WGER'),
('Exercício 4', 'Descrição do exercício 4', 4, 'WGER'),
('Exercício 5', 'Descrição do exercício 5', NULL, 'manual');

INSERT INTO protocol (title, occurred_at, patient_id, physio_id) VALUES
('Protocolo 1', '2026-06-01', 4, 1),
('Protocolo 2', '2026-06-02', 5, 2),
('Protocolo 3', '2026-06-03', 6, 1);

INSERT INTO protocol_exercise (protocol_id, exercise_id, series, reps, instructions) VALUES
(1, 1, 3, 10, 'Instruções para o exercício 1 do protocolo 1'),
(1, 2, 4, 12, 'Instruções para o exercício 2 do protocolo 1'),
(2, 3, 2, 15, 'Instruções para o exercício 3 do protocolo 2'),
(2, 4, 5, 8, 'Instruções para o exercício 4 do protocolo 2'),
(3, 5, 3, 10, 'Instruções para o exercício 5 do protocolo 3');

INSERT INTO execution_record (protocol_exercise_id, performed_on, completed, pain, sent_at) VALUES
(1, '2026-06-01', TRUE, 2, '2026-06-01 10:00:00'),
(2, '2026-06-01', TRUE, 3, '2026-06-01 10:00:00'),
(3, '2026-06-02', FALSE, 5, '2026-06-02 10:00:00'),
(4, '2026-06-02', TRUE, 1, '2026-06-02 10:00:00'),
(5, '2026-06-03', TRUE, 0, '2026-06-03 10:00:00');