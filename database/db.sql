CREATE DATABASE IF NOT EXISTS constructora;
USE constructora;

DROP TABLE IF EXISTS herramientas;

CREATE TABLE herramientas
(
  idherramienta INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(50) NOT NULL,
  marca         VARCHAR(50) NOT NULL,
  descripcion   VARCHAR(100) NOT NULL,
  fotografia    VARCHAR(200) NULL,
  condicion     ENUM('Bueno','Regular','Malo') NOT NULL DEFAULT 'Bueno',
  tipo          ENUM('Manual','Electrica') NOT NULL DEFAULT 'Electrica'
) ENGINE = InnoDB;

-- x2 Manuales
INSERT INTO herramientas
  (nombre, marca, descripcion, tipo) VALUES
  ('Alicates', 'Kamasa', 'Para trabajos electricos', 'Manual'),
  ('Destornillador', 'PB', 'Tipo cruz imantado', 'Manual');

-- x2 Electrica
INSERT INTO herramientas
  (nombre, marca, descripcion) VALUES
  ('Amoladora', 'Bosch', '500 Watts'),
  ('Taladro', 'DeWalt', 'Inalambrico 18V');

SELECT * FROM herramientas;
