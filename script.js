function calcularFactorial() {
  const input = document.getElementById("numeroInput").value;
  const numero = Number(input);

  if (isNaN(numero) || numero < 0 || !Number.isInteger(numero)) {
    alert("❌ Por favor ingresa un número entero positivo.");
    return;
  }

  let factorial = 1;
  for (let i = 1; i <= numero; i++) {
    factorial *= i;
  }

  console.log(`El factorial de ${numero} es ${factorial}`);
  document.getElementById("resultado").textContent = `✅ El factorial de ${numero} es ${factorial}`;
}