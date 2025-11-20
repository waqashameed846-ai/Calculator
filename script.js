const display = document.getElementById("display");

function appendValue(value) {
    if (display.innerText === "0") display.innerText = "";
    display.innerText += value;
}

function clearDisplay() {
    display.innerText = "0";
}

function deleteLast() {
    display.innerText = display.innerText.slice(0, -1);
    if (display.innerText === "") display.innerText = "0";
}

function calculate() {
    try {
        display.innerText = eval(display.innerText);
    } catch {
        display.innerText = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown", (e) => {
    const keys = "0123456789+-*/.";

    if (keys.includes(e.key)) {
        appendValue(e.key);
    }

    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") deleteLast();
    if (e.key === "Escape") clearDisplay();
});
