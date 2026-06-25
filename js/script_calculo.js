function getValorNumerico() {
    let limpo = valor.value.replace("R$", "").trim();
    limpo = limpo.replace(/\./g, "").replace(",", ".");
    return parseFloat(limpo) || 0;
}

function formatarReal(numero) {
    return "R$ " + numero.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function getAliquotaIpva(tipoCombustivel) {
    const aliquotas = {
        "Gasolina": 0.20,
        "Etanol": 0.15,
        "Biodiesel": 0.10,
        "Híbrido": 0.08,
        "Elétrico": 0.02
    };
    return aliquotas[tipoCombustivel] || 0;
}

function mostrarDados() {
    const resultado = document.getElementById("resultado")
    const formulario = document.getElementById("formulario")

    if (!modelo.value || !placa.value || !ano.value || !valor.value || !combustivel.value) {
        resultado.innerHTML = "<p>Preencha todos os campos!</p>";
        return;
    }

    const valorNumerico = getValorNumerico();
    const seguro = valorNumerico * 0.10;
    const aliquotaIpva = getAliquotaIpva(combustivel.value);
    const ipva = valorNumerico * aliquotaIpva;

    resultado.innerHTML = `
        <ul>
            <li>Modelo: ${modelo.value}</li>
            <li>Placa: ${placa.value}</li>
            <li>Ano: ${ano.value}</li>
            <li>Valor de mercado: ${valor.value}</li>
            <li>Seguro a pagar (10%): ${formatarReal(seguro)}</li>
            <li>IPVA a pagar (${(aliquotaIpva * 100).toFixed(0)}%): ${formatarReal(ipva)}</li>
        </ul>
    `;

    formulario.style.display = "none";
}