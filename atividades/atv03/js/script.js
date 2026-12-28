const input_1 = document.querySelector('input#num1')
const input_2 = document.querySelector('input#num2')
const input_3 = document.querySelector('input#passo')
const resposta = document.querySelector('section#contagem')

function contar() {

    if (input_1.value === '' || input_2.value === '') {
        resposta.innerHTML = '<p>Campos vazios!</p>'
        return
    }

    let numero_1 = Number(input_1.value)
    let numero_2 = Number(input_2.value)
    let passo = Number(input_3.value)

    if (numero_1 === numero_2) {
        resposta.innerHTML = '<p>Números iguais!.</p>'
        return
    }

    if (passo <= 0) {
        passo = 1
    }

    resposta.innerHTML = '<h3>Contagem:</h3> <br><br>'

    if (numero_1 < numero_2) {
        for (let i = numero_1; i <= numero_2; i += passo) {
            resposta.innerHTML += `<h4>  ${i}  </h4>`

            if (i >= numero_2) {
                resposta.innerHTML += '\u{1F3C1}'
            }
            else {
                resposta.innerHTML += '\u{1F449}'
            }
        }
    }
    else {
        for (let i = numero_1; i >= numero_2; i -= passo) {
            resposta.innerHTML += `<h4>  ${i}  </h4>`

            if (i <= numero_2) {
                resposta.innerHTML += ' \u{1F3C1} '
            }
            else {
                resposta.innerHTML += ' \u{1F449} '
            }
        }
    }
}