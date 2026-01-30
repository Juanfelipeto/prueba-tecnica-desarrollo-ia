DROP DATABASE IF EXISTS prueba_tecnica;
CREATE DATABASE prueba_tecnica;
USE prueba_tecnica;

CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    documento VARCHAR(20) UNIQUE NOT NULL,
    correo VARCHAR(100) NOT NULL,
    estado ENUM('ACTIVO', 'INACTIVO') DEFAULT 'ACTIVO',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO clientes (nombre, documento, correo, estado) VALUES ('Juan Prueba', '123456', 'juan@test.com', 'ACTIVO');