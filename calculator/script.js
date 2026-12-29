/*
const visor = document.getElementById("visor");
const buttonList = document.querySelectorAll(".button button");

buttonList.forEach((button) => {
    button.addEventListener("click", () => {
        const valor = button.textContent;
        console.log("Clicou em: ", valor);

        if (valor === "C") {
            visor.value = "";
        } else if (valor === "=") {
            try {
                visor.value = Function(`"use strict"; return (${visor.value})`)();
            } catch {
                visor.value = "Erro";
            }
        } else {
            visor.value += valor;
        }
    });
});
*/

document.addEventListener("keydown", (event) => {
    const tecla = event.key;

    if (tecla >= "0" && tecla <= "9") {
        visor.value += tecla;
    } else if (tecla === "+" || tecla === "-" || tecla === "*" || tecla === "/" || tecla === ".") {
        visor.value += tecla;
    } else if (tecla === "Enter") {
        event.preventDefault();
        try {
            visor.value = Function(`"use strict"; return (${visor.value})`)();
        } catch {
            visor.value = "Erro";
        }
    } else if (tecla === "Backspace") {
        visor.value = visor.value.slice(0, -1);
    } else if (tecla === "Escape" || tecla.toLowerCase() === "c") {
        visor.value = "";
    }
});