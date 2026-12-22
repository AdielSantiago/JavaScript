const input_data = document.querySelector('input#idata')
const resposta = document.querySelector('div#res')
const div_img = document.querySelector('div#img')

function Verificador_idade(params) {
    const ano_atual = new Date().getFullYear()
    
    if(input_data.value.length == 0 || Number(input_data.value) > ano_atual){
        window.alert('Verifique os dados e tente novamente!')
    }
    else{
        const ano_nascimento = Number(input_data.value)
        const idade = ano_atual - ano_nascimento
        const sexo = document.getElementsByName('sexo')
        let img = document.createElement('img')
        img.setAttribute('id', 'foto')
        let genero = ''

        if(sexo[0].checked){
            genero = 'homem'

            if(idade >= 0 && idade <= 10){
                img.setAttribute('src', 'img/bebe_m.png')
            }
            else if(idade < 21){
                img.setAttribute('src', 'img/jovem_m.png')
            }
            else if(idade < 50){
               img.setAttribute('src', 'img/adulto_m.png')
            }
            else{
                img.setAttribute('src', 'img/idoso_m.png')
            }
        }
        else if(sexo[1].checked){
            genero = 'mulher'

            if(idade >= 0 && idade <= 10){
                img.setAttribute('src','img/bebe_f.png')
            }
            else if(idade <= 21){
                img.setAttribute('src','img/jovem_f.png')
            }
            else if(idade <= 50){
                img.setAttribute('src','img/adulto_f.png')
            }
            else{
                img.setAttribute('src','img/idos_f.png')
            }
        }
    
        resposta.innerHTML = `Detectamos ${genero} com ${idade} anos`
        div_img.replaceChildren(img)
        
    }
}
    

