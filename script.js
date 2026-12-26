
// 1. SELECT HTML ELEMENTS

let nameInput = document.getElementById("nameInput");
let saveBtn = document.getElementById("saveBtn");
let savedName = document.getElementById("savedName");
let removeBtn = document.getElementById("removeBtn");
let darkModeBtn = document.getElementById("darkModeBtn");
let clearBtn = document.getElementById("clearBtn");


// 2. DISPLAY SAVED NAME WHEN PAGE LOADS

let storedName = localStorage.getItem("userName");

if (storedName !== null) {
    savedName.innerText = "Saved Name: " + storedName;
}


// 3. SAVE OR UPDATE NAME

saveBtn.addEventListener("click", function () {

    let name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    // Save name in localStorage
    localStorage.setItem("userName", name);

    // Update paragraph
    savedName.innerText = "Saved Name: " + name;

    // Clear input
    nameInput.value = "";

});


// 4. REMOVE SAVED NAME

removeBtn.addEventListener("click", function () {

    localStorage.removeItem("userName");

    savedName.innerText = "No name saved yet.";

    nameInput.value = "";

});


// 5. DARK MODE PERSISTENCE

// Check previously saved dark mode state
let darkMode = JSON.parse(localStorage.getItem("darkMode"));

if (darkMode === true) {
    document.body.classList.add("dark-mode");
}

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    let isDarkMode = document.body.classList.contains("dark-mode");

    // Save dark mode state
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));

});


// 6. CLEAR ALL LOCAL STORAGE

clearBtn.addEventListener("click", function () {

    localStorage.clear();

    savedName.innerText = "No name saved yet.";
    nameInput.value = "";

    document.body.classList.remove("dark-mode");

});
