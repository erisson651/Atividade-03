const modelo = document. getElementById ("modelo")
const placa = document. getElementById ("placa")
const ano = document. getElementById ("ano")
const valor = document. getElementById ("valor")
const combustivel = document. getElementById ("combustivel")

//validação do ano
year.addEventListener("input", () =>{
    if (ano.value.length> 4) {
        ano.value =ano.value.slice(0, 4);
    }
        const ano = Number(ano.value)
        if (ano < 1990 || ano > 2026) {
            ano.setCustomValidity("ano deve estar entre 1990 e 2026 ");
        }else{
            ano.serCustomValidity("")
        }
    
});

//validação do valor
valor.addEventListener("input", () =>{
    let numero = valor.value.replace(/\D|g, "")
    
    numero = ((number.numero) /
    100).toLocaleString("pt-BR", {
        style: "currency"
        currency "BRL"
    })


valor.value = numero;

})




