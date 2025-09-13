const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors()); // 🔹 Habilitar CORS

const dbConfig = {
  user: 'sa',
  password: '12345',
  server: 'TONITO\\MSSQLSERVER01',
  database: 'ArteMayaDB',
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

// GET todos los usuarios
app.get('/usuarios', async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request().query('SELECT * FROM Usuarios');
    res.json(result.recordset);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// POST crear usuario
app.post('/usuarios', async (req, res) => {
  const { primerNombre, segundoNombre, primerApellido, segundoApellido, nombreUsuario, email, rol, estado, password } = req.body;

  try {
    const pool = await sql.connect(dbConfig);
    await pool.request()
      .input('primerNombre', sql.NVarChar, primerNombre)
      .input('segundoNombre', sql.NVarChar, segundoNombre)
      .input('primerApellido', sql.NVarChar, primerApellido)
      .input('segundoApellido', sql.NVarChar, segundoApellido)
      .input('nombreUsuario', sql.NVarChar, nombreUsuario)
      .input('email', sql.NVarChar, email)
      .input('rol', sql.NVarChar, rol)
      .input('estado', sql.NVarChar, estado)
      .input('password', sql.NVarChar, password)
      .query(`
        INSERT INTO Usuarios 
        (PrimerNombre, SegundoNombre, PrimerApellido, SegundoApellido, NombreUsuario, Email, Rol, Estado, Password)
        VALUES 
        (@primerNombre, @segundoNombre, @primerApellido, @segundoApellido, @nombreUsuario, @email, @rol, @estado, @password)
      `);
    res.send({ mensaje: 'Usuario creado con éxito' });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// PUT actualizar usuario
app.put('/usuarios/:id', async (req, res) => {
  const { id } = req.params;
  const { primerNombre, segundoNombre, primerApellido, segundoApellido, nombreUsuario, email, rol, estado, password } = req.body;

  try {
    const pool = await sql.connect(dbConfig);
    await pool.request()
      .input('id', sql.Int, id)
      .input('primerNombre', sql.NVarChar, primerNombre)
      .input('segundoNombre', sql.NVarChar, segundoNombre)
      .input('primerApellido', sql.NVarChar, primerApellido)
      .input('segundoApellido', sql.NVarChar, segundoApellido)
      .input('nombreUsuario', sql.NVarChar, nombreUsuario)
      .input('email', sql.NVarChar, email)
      .input('rol', sql.NVarChar, rol)
      .input('estado', sql.NVarChar, estado)
      .input('password', sql.NVarChar, password)
      .query(`
        UPDATE Usuarios
        SET PrimerNombre=@primerNombre,
            SegundoNombre=@segundoNombre,
            PrimerApellido=@primerApellido,
            SegundoApellido=@segundoApellido,
            NombreUsuario=@nombreUsuario,
            Email=@email,
            Rol=@rol,
            Estado=@estado,
            Password=@password
        WHERE Id=@id
      `);
    res.send({ mensaje: 'Usuario actualizado con éxito' });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// DELETE usuario
app.delete('/usuarios/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const pool = await sql.connect(dbConfig);
    await pool.request()
      .input('id', sql.Int, id)
      .query('DELETE FROM Usuarios WHERE Id=@id');
    res.send({ mensaje: 'Usuario eliminado con éxito' });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(3000, () => console.log('API corriendo en http://localhost:3000'));
