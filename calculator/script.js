const screen = document.getElementById("screen");

document.querySelectorAll("button").forEach(button => {
    button.onclick = () => {
        let value = button.innerText;

        if (value === "AC") {
            screen.value = "";
        }
        else if (value === "[X]") {
            screen.value = screen.value.slice(0, -1);
        }
        else if (value === "=") {
            try {
                screen.value = eval(
                    screen.value
                        .replace(/x/g, "*")
                        .replace(/÷/g, "/")
                );
            } catch {
                screen.value = "Error";
            }
        }
        else {
            screen.value += value;
        }
    };
});