
// Student Subject Marks
let marks = [85, 90, 80, 88, 92];

// Calculate Total
let total = 0;

for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];
}

// Calculate Average
let average = total / marks.length;

// Display Results
document.getElementById("total").innerHTML = total;

document.getElementById("average").innerHTML =
    average.toFixed(2) + "%";

// Academic Status
function showMessage() {
    let message = "";

    if (average >= 50) {
        message = "Congratulations! You are doing well.";
    } else {
        message = "Keep studying and improve your marks.";
    }

    document.getElementById("message").innerHTML = message;
}
