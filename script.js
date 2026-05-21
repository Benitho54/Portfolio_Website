// Welcome Message in Console
console.log("Welcome to Benitho Portfolio Website!");

// Popup Welcome Message
window.onload = function () {

    alert("Welcome to Benitho Professional Portfolio Website!");

};

// Button Function
function showMessage() {

    alert("Thank you for visiting my portfolio website!");

}

// Change Website Title Dynamically
document.addEventListener("visibilitychange", function () {

    if (document.hidden) {

        document.title = "Come Back to My Portfolio 😄";

    } else {

        document.title = "Benitho Portfolio Website";

    }

});