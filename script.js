
const mensagem = document.getElementById("resposta");
let tempo;

const input = document.getElementById("quanty");

// Limpa a mensagem assim que o usuário começa a digitar
input.addEventListener("input", () => {
    mensagem.innerHTML = "";
    mensagem.style.backgroundColor = "";
});

function verify() {
    let quantidade = Number(document.getElementById("quanty").value)
    if (quantidade < 11) {
        mensagem.innerHTML = "fluxo baixo";
        mensagem.style.color = "green";
        mensagem.style.backgroundColor = ""; // remove cor anterior
    } else if (quantidade >= 11 && quantidade <= 20) {
        mensagem.innerHTML = "fluxo médio";
        mensagem.style.color = "yellow";
        mensagem.style.backgroundColor = "";
    } else {
        mensagem.innerHTML = "fluxo alto";
        mensagem.style.color = "white";
        mensagem.style.backgroundColor = "red";
    }

    input.value = ""; // limpa o input
    input.focus()
}