let numeros = [4, 5, 7, 3, 9, 4]
numeros.sort()

for (let i in numeros) {
    console.log(`Valor ${i}: ${numeros[i]}`)
}

posicao = numeros.indexOf(10)

if (posicao == -1) {
    console.log('Número não encontrado')
}
else {
    console.log(posicao)
}
