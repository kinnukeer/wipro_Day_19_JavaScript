// core logic for follwoing actions 
// step 1: append values 
// Step 2: clear screen
// Step 3: perform calculations
let display = document.getElementById('result');

function appendToResult(value) {
    display.value += value;
}  
function clearResult() {
    display.value = '';
}  
function calculate() {
      try {
         display.value = eval(display.value);
      } catch (error) {
         display.value = 'Error';
      }
}