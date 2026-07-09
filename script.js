const display = document.getElementById("display");
const history = document.getElementById("history");

// Add value
function append(value) {
    if (display.value === "Error") {
        display.value = "";
    }
    display.value += value;
}

// Clear
function clearDisplay() {
    display.value = "";
    history.textContent = "";
}

// Plus / Minus
function plusMinus() {
    if (display.value === "") return;

    if (display.value.startsWith("-")) {
        display.value = display.value.substring(1);
    } else {
        display.value = "-" + display.value;
    }
}

// Calculate
function calculate() {

    try {

        if (display.value === "") return;

        history.textContent = display.value + " =";

        let result = eval(display.value);

        if (!isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;

    } catch {

        display.value = "Error";

    }

}

// Keyboard Support
document.addEventListener("keydown", function(e){

    const key = e.key;

    // Numbers
    if("0123456789".includes(key)){
        append(key);
    }

    // Operators
    if(["+","-","*","/","%","."].includes(key)){
        append(key);
    }

    // Enter
    if(key==="Enter"){
        e.preventDefault();
        calculate();
    }

    // Backspace
    if(key==="Backspace"){
        display.value = display.value.slice(0,-1);
    }

    // Escape
    if(key==="Escape"){
        clearDisplay();
    }

});