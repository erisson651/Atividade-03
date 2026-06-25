const modelo = document. getElementById ("modelo")
const placa = document. getElementById ("placa")
const year = document. getElementById ("year")
const valor = document. getElementById ("valor")
const combustivel = document. getElementById ("combustivel")

//validação do ano
year.addEventListener("input", () =>{
    if (year.value.length> 4) {
        year.value =ano.value.slice(0, 4);
    }
        const ano = number(year.value)
        if (ano < 1990 || ano > 2026) {
            year.setCustomValidity("ano deve estar entre 1990 e 2026 ");
        }else{
            year.serCustomValidity("")
        }
    
});

//validação do valor




