function carregar() {
    var msg = document.querySelector('section#msg')
    var img = document.querySelector('img#foto')
    var data = new Date()
    var hora = data.getHours()

    msg.innerHTML = `<h2> A hora Atual é ${hora} horas </h2>`

    if(hora >= 0 && hora < 6){
        img.src = 'img/noite.png'
    }
    else if(hora >= 6 && hora < 12){
        img.src = 'img/manhã.png'
    }
    else if(hora >= 12 && hora < 18){
        img.src = 'img/tarde.png'
    }
    else if(hora >= 18 && hora <= 23 ){
        img.src = 'img/noite.png'
    }
}
