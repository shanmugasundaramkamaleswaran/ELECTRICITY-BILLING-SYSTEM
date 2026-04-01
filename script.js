document.getElementById("billForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var num1 = parseFloat(document.getElementById("units").value);
    var result = 0;

    if (num1 > 0 && num1 <= 100) {
        result = num1 * 0;
    }
    else if (num1 > 100 && num1 <= 200) {
        result = num1 * 3.25;
    }
    else if (num1 > 200 && num1 <= 300) {
        result = num1 * 4.70;
    }
    else if (num1 > 300 && num1 <= 400) {
        result = num1 * 6.30;
    }
    else if (num1 > 400 && num1 <= 500) {
        result = num1 * 7.50;
    }
    else if (num1 > 500 && num1 <= 600) {
        result = num1 * 8.40;
    }
    else if (num1 > 600 && num1 <= 800) {
        result = num1 * 9.45;
    }
    else if (num1 > 800 && num1 <= 1000) {
        result = num1 * 10.50;
    }
    else if (num1 > 1000) {
        result = num1 * 11.55;
    }
    else {
        document.getElementById("result").innerHTML = "Invalid input";
        return;
    }

    document.getElementById("result").innerHTML = 
        "Total Bill: ₹ " + result.toFixed(2);
});