let input = document.getElementById('num1')
let select = document.getElementById('seltab')

function Tabuada(params) {
    if (input.value.length === 0) {
        window.alert('Por favor, digite um número!')
        return
    }
    
    let numero = Number(input.value)
    let cont = 1

    select.innerHTML = ''

    while (cont <= 10) {
        let item = document.createElement('option')
        item.textContent = `${numero} x ${cont} = ${numero * cont}`
        item.value = `tab${cont}`
        select.appendChild(item)

        cont += 1
    }
    
}