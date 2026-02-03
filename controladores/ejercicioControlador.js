const Ejercicio = require('../modelos/PreferenciasEjercicio');

exports.guardarPreferencias = async (req, res) => {
  try {
    const nuevo = new Ejercicio({
      ...req.body,
      usuario: req.usuario.id
    });

    await nuevo.save();

    res.json({ mensaje: 'Preferencias de ejercicio guardadas correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al guardar preferencias de ejercicio' });
  }
};
