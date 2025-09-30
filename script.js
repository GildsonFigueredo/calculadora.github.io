function calcular(operacao) {
  const numero1 = parseFloat(document.getElementById('numero1').value);
  const numero2 = parseFloat(document.getElementById('numero2').value);
  const resultado = document.getElementById('resultado');

  if (isNaN(numero1) || isNaN(numero2)) {
    resultado.innerHTML = "Por favor, insira dois números válidos.";
    return;
  }

  let res;
  switch (operacao) {
    case '+':
      res = numero1 + numero2;
      break;
    case '-':
      res = numero1 - numero2;
      break;
    case '*':
      res = numero1 * numero2;
      break;
    case '/':
      if (numero2 === 0) {
        resultado.innerHTML = "Não é possível dividir por zero.";
        return;
      }
      res = numero1 / numero2;
      break;
  }

  resultado.innerHTML = `Resultado: ${res}`;
}