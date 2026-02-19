function calculateBMI(){

    var weight = parseFloat(document.getElementById("weight").value);
    var height = parseFloat(document.getElementById("height").value);
    var output = document.getElementById("output");
    var resultBox = document.getElementById("resultBox");

    if(isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0){
        output.innerHTML = "⚠ Please enter valid values!";
        resultBox.style.background = "rgba(255,0,0,0.4)";
        return;
    }

    // If height entered in cm, convert to meter
    if(height > 3){
        height = height / 100;
    }

    var bmi = weight / (height * height);
    bmi = bmi.toFixed(2);

    var category = "";

    if(bmi < 18.5){
        category = "Underweight 😔";
        resultBox.style.background = "rgba(0,123,255,0.5)";
    }
    else if(bmi < 24.9){
        category = "Normal Weight 😊";
        resultBox.style.background = "rgba(40,167,69,0.5)";
    }
    else if(bmi < 29.9){
        category = "Overweight 😐";
        resultBox.style.background = "rgba(255,193,7,0.6)";
    }
    else{
        category = "Obese 😟";
        resultBox.style.background = "rgba(220,53,69,0.6)";
    }

    output.innerHTML = "Your BMI is <b>" + bmi + "</b><br>" + category;
}
