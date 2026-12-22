var input_data = document.querySelector('input#idata')
var inputs_sexo = document.querySelectorAll('input.csexo')

function Verificador_idade(params) {
    const ano_atual = new Date().getFullYear()
    var ano_nascimento = Number(input_data.value)

    const idade = ano_atual - ano_nascimento
    alert(idade)
}
