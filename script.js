console.log("Script started")
let clicks = 0;
let clickValue = 1;
let clickDisplay = document.getElementById("click-display");

// Variable for level display
let levelDisplay = document.getElementById("level-display");

clickDisplay.innerText = "Clicks : " + clicks;
function handleClick() {
    console.log("click");

    clicks = clicks + 1;

    clickDisplay.innerText = "Clicks: " + clicks;

    if (clicks == 10) {
        alert("Congrats! You've reached level 2!!!");
        levelDisplay.innerText = "Level 2";
        clickValue = 2;
    }
}