let display = document.querySelector("#display");

function clearDisplay() {
    display.value = "";
}

function appendValue(value) {
    display.value += value
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "error qureshi";
    }
}