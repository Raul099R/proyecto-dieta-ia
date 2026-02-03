const Datos = require('../modelos/DatosPersonales');

exports.guardarDatos = async (req, res) => {
  try {
    const datos = await Datos.findOneAndUpdate(
      { usuario: req.usuario.id },
      { ...req.body, usuario: req.usuario.id },
      { new: true, upsert: true }
    );

    res.json({ msg: 'Datos personales guardados correctamente', datos });

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: 'Error del servidor', error });
  }
};

exports.obtenerDatos = async (req, res) => {
  try {
    const datos = await Datos.findOne({ usuario: req.usuario.id });
    res.json(datos);
  } catch (error) {
    res.status(500).json({ msg: 'Error del servidor', error });
  }
};
