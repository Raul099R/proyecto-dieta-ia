const Alimento = require('../modelos/Alimento');

exports.agregarAlimento = async (req, res) => {
  try {
    const alimento = new Alimento({
      ...req.body,
      usuario: req.usuario.id
    });

    await alimento.save();
    res.json({ msg: 'Alimento agregado correctamente', alimento });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error al guardar alimento' });
  }
};

exports.obtenerAlimentos = async (req, res) => {
  try {
    const alimentos = await Alimento.find({
      usuario: req.usuario.id
    });

    res.json(alimentos);

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error al obtener alimentos' });
  }
};

exports.eliminarAlimento = async (req, res) => {
  try {
    await Alimento.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Alimento eliminado correctamente' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error al eliminar alimento' });
  }
};
