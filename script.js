let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

// Sound
let sound = new Audio("https://www.fesliyanstudios.com/play-mp3/387");

function append(value) {
    display.value += value;
    sound.play();
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let result = eval(display.value);

        let li = document.createElement("li");
        li.textContent = display.value + " = " + result;
        historyList.appendChild(li);

        display.value = result;
    } catch {
        display.value = "Error";
    }
}

// TOGGLE MODE FIXED
function toggleMode() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");

    let btn = document.querySelector(".toggle");

    if(document.body.classList.contains("dark")) {
        btn.textContent = "☀️ Light Mode";
    } else {
        btn.textContent = "🌙 Dark Mode";
    }
}