function convertirTemperatura() {
  const entrada = document.getElementById("celsius").value;
  const celsius = parseFloat(entrada);
  const resultado = document.getElementById("resultado");

  if (!isNaN(celsius)) {
    const fahrenheit = (celsius * 9/5) + 32;
    const kelvin = celsius + 273.15;

    resultado.innerHTML = `
      <strong>Fahrenheit:</strong> ${fahrenheit.toFixed(2)} °F<br>
      <strong>Kelvin:</strong> ${kelvin.toFixed(2)} K
    `;
  } else {
    resultado.innerHTML = `<span style="color:red;">⚠️ Error: Ingresa un número válido.</span>`;
  }
}