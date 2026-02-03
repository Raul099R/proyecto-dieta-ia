const Habitos = require('../modelos/HabitosAlimenticios');

exports.guardarHabitos = async (req, res) => {
  try {
    const nuevo = new Habitos({
      ...req.body,
      usuario: req.usuario.id
    });

    await nuevo.save();

    res.json({ mensaje: 'Hábitos alimenticios guardados correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al guardar hábitos' });
  }
};
