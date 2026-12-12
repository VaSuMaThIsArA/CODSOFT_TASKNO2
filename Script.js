const display = document.getElementById("display");

const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        let value = button.textContent.trim();

        if (value.toUpperCase() === "AC") {
            display.value = "0";
        }

        else if (value === "=") {
            try {
                if (!/^[0-9+\-*/%.() ]+$/.test(display.value)) {
                    throw Error();
                }

                display.value = Function(
                    '"use strict"; return (' + display.value + ')'
                )();

            } catch {
                display.value = "Error";
            }
        }

        else {
            if (display.value === "0" || display.value === "Error") {
                display.value = value;
            } else {
                display.value += value;
            }
        }

    });

});