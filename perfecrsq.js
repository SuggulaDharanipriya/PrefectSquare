function checkPerfectSquare() {
    let num1 = parseFloat(document.getElementById('num1').value);
    let resultElement = document.querySelector('h2');

    if (isNaN(num1) || num1 <= 0) {
        alert("Please enter a valid number");
        resultElement.textContent = "Result: Invalid input";
        return;
    }

    let sqrt = Math.sqrt(num1); // find the square root
    if (Number.isInteger(sqrt)) {
        resultElement.textContent = `Result: ${num1} is a perfect square`;
    } else {
        resultElement.textContent = `Result: ${num1} is not a perfect square`;
    }
}
