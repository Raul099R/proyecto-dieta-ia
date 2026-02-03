const Datos = require('../modelos/DatosPersonales');
const Alimento = require('../modelos/Alimento');
const Plan = require('../modelos/PlanPersonalizado');

function construirPrompt(datos, alimentos, objetivo) {
  const lista = alimentos.map(a =>
    `${a.nombre} (${a.tipo}, ${a.cantidad}g)`
  ).join(", ");

  return `
Eres un nutricionista profesional.

Datos del usuario:
Peso: ${datos.peso} kg
Edad: ${datos.edad} años
Altura: ${datos.altura} cm

Objetivo: ${objetivo}

Alimentos disponibles:
${lista}

Genera un plan diario completo con:
- Desayuno
- Snack
- Almuerzo
- Merienda
- Cena

Incluye cantidades aproximadas, macros estimados y consejos nutricionales.
Incluye también una rutina de ejercicios acorde al objetivo.
`;
}

function generarPlanSimulado(datos, alimentos, objetivo) {
  let plan = `PLAN PERSONALIZADO\n\n`;

  plan += `OBJETIVO: ${objetivo.toUpperCase()}\n\n`;

  plan += `DATOS:\n`;
  plan += `Peso: ${datos.peso}kg\nEdad: ${datos.edad}\nAltura: ${datos.altura}cm\n\n`;

  plan += `ALIMENTOS DISPONIBLES:\n`;
  alimentos.forEach(a => {
    plan += `- ${a.nombre} (${a.tipo}) ${a.cantidad}g\n`;
  });

  plan += `\nMENÚ SUGERIDO:\n`;

  if (objetivo === 'bajar peso') {
    plan += `Desayuno: Huevo + fruta\nSnack: Yogurt\nAlmuerzo: Pollo + ensalada\nCena: Ensalada + proteína ligera\n`;
  } else if (objetivo === 'aumentar masa muscular') {
    plan += `Desayuno: Avena + huevo + fruta\nSnack: Frutos secos\nAlmuerzo: Arroz + pollo\nCena: Proteína + carbohidrato\n`;
  } else {
    plan += `Dieta balanceada entre proteína, carbohidrato y grasa saludable\n`;
  }

  plan += `\nRUTINA:\n`;

  if (objetivo === 'bajar peso') {
    plan += `Cardio 30min + abdomen\n`;
  } else if (objetivo === 'aumentar masa muscular') {
    plan += `Pesas 45min + fuerza\n`;
  } else {
    plan += `Rutina general full body\n`;
  }

  return plan;
}

exports.generarPlan = async (req, res) => {
  try {
    const { objetivo } = req.body;

    if (!objetivo) {
      return res.status(400).json({ msg: "Debes seleccionar un objetivo" });
    }

    const datos = await Datos.findOne({ usuario: req.usuario.id });
    const alimentos = await Alimento.find({ usuario: req.usuario.id });

    if (!datos || alimentos.length === 0) {
      return res.status(400).json({
        msg: "Faltan datos personales o alimentos"
      });
    }

    const plan = generarPlanSimulado(datos, alimentos, objetivo);

    const nuevo = new Plan({
      usuario: req.usuario.id,
      plan,
      objetivo
    });

    await nuevo.save();

    res.json({ plan });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error generando plan IA" });
  }
};
