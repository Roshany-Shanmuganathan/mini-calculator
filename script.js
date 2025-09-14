function add() {
  // get input
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);

  let result = num1 + num2;
  document.getElementById("result").value = result;
}
function sub() {
  // get input
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);

  let result = num1 - num2;
  document.getElementById("result").value = result;
}
function mul() {
  // get input
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);

  let result = num1 * num2;
  document.getElementById("result").value = result;
}
function divide() {
  // get function
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);

  let result = num1 / num2;
  document.getElementById("result").value = result;
}
function clearfile() {
  document.getElementById("num1").value = " ";
  document.getElementById("num2").value = " ";
  document.getElementById("result").value = " ";
}
