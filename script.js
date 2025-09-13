function appendNumber(num) {
  document.getElementById("display").value += num;
}

function appendOperator(op) {
  let display = document.getElementById("display");
  if (display.value !== "" && !isNaN(display.value.slice(-1))) {
    display.value += op;
  }
}

function calculate() {
  let display = document.getElementById("display");
  try {
    display.value = eval(display.value); 
  } catch {
    display.value = "Error";
  }
}

function clearCalc() {
  document.getElementById("display").value = "";
}

function backspace() {
  let display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}


document.addEventListener("keydown", function(event) {
  let key = event.key;
  let display = document.getElementById("display");

  if (!isNaN(key) || key === ".") {
   
    appendNumber(key);
  } else if (["+", "-", "*", "/"].includes(key)) {
   
    appendOperator(key);
  } else if (key === "Enter" || key === "=") {
    e
    calculate();
  } else if (key === "Backspace") {
    
    backspace();
  } else if (key.toLowerCase() === "c") {
    
    clearCalc();
  }
});
