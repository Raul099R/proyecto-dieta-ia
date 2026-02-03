function procesarIA() {
  fetch(`${API}/dieta/recomendar`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + localStorage.getItem("token")
    },
    body: JSON.stringify({
      edad: edad.value,
      peso: peso.value,
      estatura: estatura.value,
      actividad: actividad.value,
      alimentos: alimentos.value.toLowerCase(),
      habitos: habitos.value,
      presupuesto: presupuesto.value,
      ejercicio: ejercicio.value,
      tiempo: tiempo.value
    })
  })
  .then(r => r.json())
  .then(d => {
    let html = `<h4>Plan Personalizado IA</h4>`;
    html += `<b>Dieta:</b><ul>${d.resultado.dieta.map(x=>`<li>${x}</li>`).join("")}</ul>`;
    html += `<b>Ejercicio:</b><ul>${d.resultado.ejercicio.map(x=>`<li>${x}</li>`).join("")}</ul>`;
    resultado.innerHTML = html;
  });
}
