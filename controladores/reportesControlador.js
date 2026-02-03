const Usuario = require('../modelos/Usuario');
const Datos = require('../modelos/DatosPersonales');
const Habitos = require('../modelos/HabitosAlimenticios');
const Plan = require('../modelos/PlanPersonalizado');

exports.obtenerReportes = async (req, res) => {
  try {
    const usuarios = await Usuario.countDocuments();
    const datos = await Datos.find();
    const habitos = await Habitos.find();
    const planes = await Plan.find();

    const pesoPromedio =
      datos.reduce((sum, d) => sum + (d.peso || 0), 0) / (datos.length || 1);

    res.json({
      totalUsuarios: usuarios,
      pesoPromedio: pesoPromedio.toFixed(2),
      habitos,
      planes
    });

  } catch (error) {
    res.status(500).json({ msg: 'Error al generar reportes' });
  }
};
