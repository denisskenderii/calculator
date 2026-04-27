const input = document.getElementById("calculation");
const resultDiv = document.getElementById("results");
function appendToInput(value) {
    input.value += value;
}
function deleteLastCharacter() {
    input.value = input.value.slice(0, -1);
}
function calculateResult() {
    try {
        const finalAnswer = eval(input.value);
        resultDiv.textContent = finalAnswer;
    } catch (error) {
        resultDiv.textContent = "Error";
    }
}
const inputField = document.getElementById("calculation");

inputField.addEventListener("keydown", function(event) {
    // List of allowed keys
    const allowedKeys = [
        '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 
        '+', '-', '*', '/', '.', '(', ')', '%',
        'Backspace', 'Enter', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab'
    ];

    // If the key pressed is NOT in our allowed list, stop it!
    if (!allowedKeys.includes(event.key)) {
        event.preventDefault();
    }

    // Special case: If they press "Enter", run your calculation!
    if (event.key === "Enter") {
        event.preventDefault(); // Stop form refresh
        calculateResult();
    }
});