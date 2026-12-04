document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("calcForm");
  const leftInput = document.getElementById("leftOperand");
  const operatorSelect = document.getElementById("operator");
  const rightInput = document.getElementById("rightOperand");

  function isPositiveInteger(value) {
    const trimmed = value.trim();
    return /^\d+$/.test(trimmed);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const leftRaw = leftInput.value;
    const rightRaw = rightInput.value;
    const operator = operatorSelect.value;

    if (!isPositiveInteger(leftRaw) || !isPositiveInteger(rightRaw)) {
      alert("Error : (");
      return;
    }

    const left = Number(leftRaw.trim());
    const right = Number(rightRaw.trim());

    if ((operator === "/" || operator === "%") && right === 0) {
      alert("It's over 9000!");
      return;
    }

    let result;
    switch (operator) {
      case "+":
        result = left + right;
        break;
      case "-":
        result = left - right;
        break;
      case "*":
        result = left * right;
        break;
      case "/":
        result = left / right;
        break;
      case "%":
        result = left % right;
        break;
      default:
        alert("Error : (");
        return;
    }

    console.log(result);
    alert(result);
  });

  setInterval(() => {
    alert("Please, use me.");
  }, 30000);
});
