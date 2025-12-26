/*
    BMI Calculator
    CS50 Final Project
    Author: Abdurehman
*/

// Main function
function calculateBMI() {
    const weightInput = document.getElementById("weight").value;
    const heightInput = document.getElementById("height").value;

    const weight = parseFloat(weightInput);
    const height = parseFloat(heightInput);

    const bmiValue = document.getElementById("bmi-value");
    const bmiCategory = document.getElementById("bmi-category");

    // Reset styles
    bmiValue.className = "";
    bmiCategory.className = "";

    // Input validation
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        bmiValue.textContent = "Invalid input";
        bmiValue.classList.add("error");
        bmiCategory.textContent = "Please enter valid numbers";
        return;
    }

    // Convert height to meters
    const heightMeters = height / 100;

    // BMI formula
    const bmiRaw = weight / (heightMeters * heightMeters);
    const bmi = bmiRaw.toFixed(2);

    bmiValue.textContent = `BMI: ${bmi}`;

    // Determine category
    if (bmiRaw < 18.5) {
        bmiCategory.textContent = "Underweight";
        bmiCategory.classList.add("underweight");
    } 
    else if (bmiRaw < 25) {
        bmiCategory.textContent = "Normal weight";
        bmiCategory.classList.add("normal");
    } 
    else if (bmiRaw < 30) {
        bmiCategory.textContent = "Overweight";
        bmiCategory.classList.add("overweight");
    } 
    else {
        bmiCategory.textContent = "Obese";
        bmiCategory.classList.add("obese");
    }
}
