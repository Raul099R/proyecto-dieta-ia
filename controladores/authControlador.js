const Usuario = require('../modelos/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTRO
const registro = async (req, res) => {
  try {
    const { nombre, correo, password } = req.body;

    const existe = await Usuario.findOne({ correo });
    if (existe) {
      return res.status(400).json({ mensaje: "El correo ya existe" });
    }

    const hash = await bcrypt.hash(password, 10);

    const usuario = await Usuario.create({
      nombre,
      correo,
      password: hash
    });

    res.json({ mensaje: "Usuario registrado correctamente", usuario });

  } catch (error) {
    res.status(500).json({ mensaje: "Error en registro", error });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { correo, password } = req.body;

    const usuario = await Usuario.findOne({ correo });
    if (!usuario) {
      return res.status(400).json({ mensaje: "Usuario no existe" });
    }

    const valido = await bcrypt.compare(password, usuario.password);
    if (!valido) {
      return res.status(400).json({ mensaje: "Credenciales incorrectas" });
    }

    const token = jwt.sign(
      { id: usuario._id },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({ mensaje: "Login exitoso", token });

  } catch (error) {
    res.status(500).json({ mensaje: "Error en login", error });
  }
};

// RECUPERAR CONTRASEÑA
const recuperar = async (req, res) => {
  try {
    const { correo, nueva } = req.body;

    const usuario = await Usuario.findOne({ correo });
    if (!usuario) {
      return res.status(404).json({ mensaje: "Correo no encontrado" });
    }

    const hash = await bcrypt.hash(nueva, 10);
    usuario.password = hash;
    await usuario.save();

    res.json({ mensaje: "Contraseña actualizada correctamente" });

  } catch (error) {
    res.status(500).json({ mensaje: "Error al recuperar contraseña", error });
  }
};

module.exports = {
  registro,
  login,
  recuperar
};
