
//  Switch
function show(id) {
    var cards = document.getElementsByClassName("card");

    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.remove("active");
    }

    document.getElementById(id).classList.add("active");
}

//  Interest
function si() {
    var p = document.getElementById("p").value;
    var r = document.getElementById("r").value;
    var t = document.getElementById("t").value;

    if (p <= 0 || r <= 0 || t <= 0) {
        document.getElementById("e1").innerText = "Enter valid values";
        return;
    }

    var i = (p*r*t)/100;
    var total = Number(p) + i;

    document.getElementById("e1").innerText = "";
    document.getElementById("r1").innerText =
        "Interest: ₹" + i.toFixed(2) + " | Total: ₹" + total.toFixed(2);
}

//  BMI
function bmi() {
    var h = document.getElementById("h").value;
    var w = document.getElementById("w").value;

    if (h <= 0 || w <= 0) {
        document.getElementById("e2").innerText = "Enter valid values";
        return;
    }

    var b = w / ((h/100)*(h/100));

    var c = "";
    if (b < 18.5) c = "Underweight";
    else if (b < 25) c = "Normal";
    else if (b < 30) c = "Overweight";
    else c = "Obese";

    document.getElementById("e2").innerText = "";
    document.getElementById("r2").innerText =
        "BMI: " + b.toFixed(2) + " (" + c + ")";
}

//  Calories
function cal() {
    var age = document.getElementById("age").value;
    var w = document.getElementById("cw").value;
    var h = document.getElementById("ch").value;

    if (age <= 0 || w <= 0 || h <= 0) {
        document.getElementById("e3").innerText = "Enter valid values";
        return;
    }

    var cal = (10*w + 6.25*h - 5*age + 5);

    document.getElementById("e3").innerText = "";
    document.getElementById("r3").innerText =
        "Calories: " + Math.round(cal) + " kcal";
}

