
const buttons = document.querySelectorAll(".answer-btn");
const result = document.querySelector(".result");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        result.style.visibility = "visible";

        if (button.textContent === "Paris") {
            result.textContent = "Bonne réponse ! 🎉";
            result.style.color = "green";
        } else {
            result.textContent = "Mauvaise réponse ! ❌";
            result.style.color = "red";
        }

    });

});
