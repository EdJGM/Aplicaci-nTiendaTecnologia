const express = require("express")
const cors = require("cors")
const pool = require("./database")

const app = express()

app.use(express.json())
app.use(cors())

app.get('/ping', (req, res) => {
    pool.query('SELECT NOW()', (err, results) => {
        if (err) {
            console.error('Error al intentar conectar a la base de datos', err);
            res.json({ success: false });
        } else {
            console.log('Conexión exitosa a la base de datos');
            res.json({ success: true });
        }
    });
});

app.listen(4000, () => console.log('Server is running on port 4000'))
