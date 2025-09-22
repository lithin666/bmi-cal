// Select elements
const calculateBtn = document.getElementById("Calculate");
const resetBtn = document.getElementById("Reset");
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const result = document.getElementById("result");
const comment = document.getElementById("comment");

// Event listener for Calculate button
calculateBtn.addEventListener("click", () => {
    const height = parseFloat(heightInput.value);
    const weight = parseFloat(weightInput.value);

    // Validation
    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        alert("Please enter valid height and weight values!");
        return;
    }

    // Convert height from cm to meters
    const heightInMeters = height / 100;

    // Calculate BMI
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

    // Display BMI
    result.textContent = bmi;

    // Display comment based on BMI range
    if (bmi < 18.5) {
        comment.textContent = "underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        comment.textContent = "normal weight";
    } else if (bmi >= 25 && bmi < 29.9) {
        comment.textContent = "overweight";
    } else {
        comment.textContent = "obese";
    }
});

// Event listener for Reset button
resetBtn.addEventListener("click", () => {
    heightInput.value = "";
    weightInput.value = "";
    result.textContent = "00.00";
    comment.textContent = "—";
});