const lengthInput = document.getElementById('length');
const widthInput = document.getElementById('width');

function calculate() {
  const length = parseFloat(lengthInput.value);
  const width = parseFloat(widthInput.value);

  if (isNaN(length) || isNaN(width)) {
    result.textContent = 'Будь ласка, введіть числа!';
    result.style.color = 'red';
    return;
  }

  const perimeter = 2 * (length + width);
  const square = length * width;
  const diagonal = Math.sqrt(length ** 2 + width ** 2).toFixed(2);

  result.textContent = `Периметр: ${perimeter}\nПлоща: ${square}\nДіагональ: ${diagonal}`;
  result.style.color = 'green';
}

lengthInput.addEventListener('input', calculate);
widthInput.addEventListener('input', calculate);
