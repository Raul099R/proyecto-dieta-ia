require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/db');
const iaRutas = require("./rutas/iaRutas");
const app = express();
conectarDB();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use('/api/auth', require('./rutas/authRutas'));
app.use('/api/usuarios', require('./rutas/usuarioRutas'));
app.use('/api/dieta', require('./rutas/dietaRutas'));
app.use('/api/ejercicio', require('./rutas/ejercicioRutas'));
app.use('/api/datos-personales', require('./rutas/datosPersonalesRutas'));
app.use('/api/habitos', require('./rutas/habitosRutas'));
app.use('/api/ia', require('./rutas/iaRutas'));
app.use('/api/reportes', require('./rutas/reportesRutas'));
app.use('/api/alimentos', require('./rutas/alimentoRutas'));
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
