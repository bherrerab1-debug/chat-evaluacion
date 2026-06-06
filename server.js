const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Parámetros de conexión requeridos por la Serie III de tu examen
const dbConfig = {
    user: 'usr_DesaWebDevUMG',
    password: '!ngGuast@360',
    server: 'svr-sql-ctezo.southcentralus.cloudapp.azure.com',
    database: 'db_DesaWebDevUMG',
    options: {
        encrypt: true, 
        trustServerCertificate: true 
    }
};

// Endpoint que lee directamente tu tabla asignada en SQL Server
app.get('/api/db-mensajes', async (req, res) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request()
            .query('SELECT Login_Emisor, Contenido FROM [dbo].[Chat_Mensaje]');
        
        res.json(result.recordset);
    } catch (err) {
        console.error("Error en SQL Server: ", err);
        res.status(500).send("Error de base de datos");
    }
});

app.listen(3000, () => {
    console.log('🚀 Servidor puente corriendo en http://localhost:3000');
});