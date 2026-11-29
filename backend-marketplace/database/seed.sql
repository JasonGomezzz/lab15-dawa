-- Datos de prueba para el Mini Marketplace
-- Ejecutar DESPUÉS del primer `npm run dev` (Sequelize crea la tabla products).
-- Uso: mysql -h HOST -P PUERTO -u root -p railway < database/seed.sql
-- Se puede volver a ejecutar: limpia la tabla y reinicia los ids.

SET NAMES utf8mb4;
USE railway;

TRUNCATE TABLE products;

INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt) VALUES
  ('Audífonos Sony WH-CH520',        189.00, 'Inalámbricos, hasta 50 horas de batería y carga rápida', NOW(), NOW()),
  ('Teclado mecánico Redragon Kumara', 159.90, 'Switches rojos, retroiluminación y formato TKL',          NOW(), NOW()),
  ('Mouse Logitech G203',             79.90, 'Sensor de 8000 DPI con iluminación RGB',                  NOW(), NOW()),
  ('Monitor LG 24" IPS',             549.00, 'Full HD, 75 Hz y bordes delgados en tres lados',          NOW(), NOW()),
  ('Disco SSD Kingston 1TB NV2',     249.90, 'NVMe PCIe 4.0 con lectura de hasta 3500 MB/s',            NOW(), NOW()),
  ('Webcam Logitech C920',           299.00, 'Full HD 1080p con dos micrófonos estéreo',                NOW(), NOW()),
  ('Smartwatch Xiaomi Mi Band 8',    159.00, 'Pantalla AMOLED y monitoreo de ritmo cardiaco',           NOW(), NOW()),
  ('Parlante JBL Go 4',              169.90, 'Bluetooth 5.3, resistente al agua IP67',                  NOW(), NOW()),
  ('Cargador Anker 65W GaN',         139.00, 'Tres puertos USB-C/USB-A, compacto para viaje',           NOW(), NOW()),
  ('Mochila Xiaomi para laptop 15.6"', 119.90, 'Tela repelente al agua con bolsillo antirrobo',         NOW(), NOW());
