const modelo = document.getElementById("modelo")
const placa = document.getElementById("placa")
const ano = document.getElementById("ano")
const valor = document.getElementById("valor")
const combustivel = document.getElementById("combustivel")

//validação do ano
ano.addEventListener("input", () => {
    if (ano.value.length > 4) {
        ano.value = ano.value.slice(0, 4);
    }

    const anoNum = Number(ano.value)
    if (anoNum < 1990 || anoNum > 2026) {
        ano.setCustomValidity("ano deve estar entre 1990 e 2026");
    } else {
        ano.setCustomValidity("");
    }
});

//máscara de valor em R$
valor.addEventListener("input", () => {
    let digits = valor.value.replace(/\D/g, "");

    if (digits === "") {
        valor.value = "";
        return;
    }

    let numero = (parseInt(digits, 10) / 100).toFixed(2);
    let partes = numero.split(".");
    let inteiro = partes[0];
    let centavos = partes[1];
    inteiro = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    valor.value = "R$ " + inteiro + "," + centavos;
});