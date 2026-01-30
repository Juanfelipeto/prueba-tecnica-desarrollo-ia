const mysql = require('mysql2');
// Usa tus datos de XAMPP
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // En XAMPP suele estar vacío
  database: 'prueba_tecnica' 
});

connection.connect((err) => {
  if (err) {
    console.error('❌ ERROR: No se pudo conectar a la BD:', err.message);
    return;
  }
  console.log('✅ ¡CONECTADO! El backend sí llega a MySQL de XAMPP.');
  connection.end();
});