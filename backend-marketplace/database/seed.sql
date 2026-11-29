-- Datos de prueba para el Mini Marketplace
-- Ejecutar DESPUÉS de `npm run dev` (Sequelize crea las tablas al arrancar).
-- Uso: mysql -h HOST -P PUERTO -u root -p railway < database/seed.sql
-- Se puede volver a ejecutar: limpia productos y categorías y reinicia los ids.
-- No toca las tablas users ni roles.
--
-- Fotos: Wikimedia Commons (licencias libres). Algunas son de un modelo
-- cercano (p. ej. Sony WH-CH510 para el CH520). Un producto sin ImageUrl
-- muestra un placeholder en el frontend; la URL se puede editar desde /admin.

SET NAMES utf8mb4;
USE railway;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE products;
TRUNCATE TABLE categories;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO categories (id, nombre, createdAt, updatedAt) VALUES
  (1, 'Audio',          NOW(), NOW()),
  (2, 'Periféricos',    NOW(), NOW()),
  (3, 'Monitores',      NOW(), NOW()),
  (4, 'Almacenamiento', NOW(), NOW()),
  (5, 'Wearables',      NOW(), NOW()),
  (6, 'Accesorios',     NOW(), NOW());

INSERT INTO products (nombre, precio, descripcion, CategoryId, ImageUrl, createdAt, updatedAt) VALUES
  ('Audífonos Sony WH-CH520',          189.00, 'Inalámbricos, hasta 50 horas de batería y carga rápida', 1, 
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Sony_WH-CH510_Bluetooth_Over-Ear_Headphone.jpg/960px-Sony_WH-CH510_Bluetooth_Over-Ear_Headphone.jpg', NOW(), NOW()),
  ('Teclado mecánico Redragon Kumara', 159.90, 'Switches rojos, retroiluminación y formato TKL',          2, 
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Mechanical_Keyboard.jpg/960px-Mechanical_Keyboard.jpg', NOW(), NOW()),
  ('Mouse Logitech G203',               79.90, 'Sensor de 8000 DPI con iluminación RGB',                  2, 
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/2023_Mysz_komputerowa_Logitech_G903_Lightspeed.jpg/960px-2023_Mysz_komputerowa_Logitech_G903_Lightspeed.jpg', NOW(), NOW()),
  ('Monitor LG 24" IPS',               549.00, 'Full HD, 75 Hz y bordes delgados en tres lados',          3,
    'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Taipei_IT_Month_LG_29EA93-P_20131203.jpg/960px-Taipei_IT_Month_LG_29EA93-P_20131203.jpg', NOW(), NOW()),
  ('Disco SSD Kingston 1TB NV2',       249.90, 'NVMe PCIe 4.0 con lectura de hasta 3500 MB/s',            4,
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/2023_Dysk_SSD_Kingston_NV2_2TB.jpg/960px-2023_Dysk_SSD_Kingston_NV2_2TB.jpg', NOW(), NOW()),
  ('Webcam Logitech C920',             299.00, 'Full HD 1080p con dos micrófonos estéreo',                2,
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Webcam_01.jpg/960px-Webcam_01.jpg', NOW(), NOW()),
  ('Smartwatch Xiaomi Mi Band 8',      159.00, 'Pantalla AMOLED y monitoreo de ritmo cardiaco',           5,
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Xiaomi_Mi_Band_8.jpg/960px-Xiaomi_Mi_Band_8.jpg', NOW(), NOW()),
  ('Parlante JBL Go 4',                169.90, 'Bluetooth 5.3, resistente al agua IP67',                  1,
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/JBL_GO_1st_generation.jpg/960px-JBL_GO_1st_generation.jpg', NOW(), NOW()),
  ('Cargador Anker 65W GaN',           139.00, 'Tres puertos USB-C/USB-A, compacto para viaje',           6,
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Silicon_vs_GaN_30W_USB-C_chargers.jpg/960px-Silicon_vs_GaN_30W_USB-C_chargers.jpg', NOW(), NOW()),
  ('Mochila Xiaomi para laptop 15.6"', 119.90, 'Tela repelente al agua con bolsillo antirrobo',          6, 
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Peak_Design_Everyday_Backpack_30_L.jpg/960px-Peak_Design_Everyday_Backpack_30_L.jpg', NOW(), NOW());
