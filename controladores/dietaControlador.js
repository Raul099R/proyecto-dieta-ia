const Historial = require('../modelos/Historial');
const IA = require('./iaControlador');

exports.recomendar = async (req, res) => {
  const datos = req.body;
  const resultado = IA.generarRecomendacion(datos);

  await Historial.create({
    usuario: req.usuario.id,
    ...datos,
    dieta: resultado.dieta,
    ejercicio: resultado.ejercicio
  });

  res.json({
    mensaje: "Recomendación generada",
    resultado
  });
};
