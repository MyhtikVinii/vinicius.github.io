function tirarfechar() {
    let fecha = document.getElementById("fecha")
    let menu = document.getElementById("benu")
    let abre = document.getElementById("menu")
    abre.style.display = "none"
    fecha.style.display = "block"
    menu.style.display = "block"
}
function tirarfechaar() {
    let fecha = document.getElementById("fecha")
    let menu = document.getElementById("benu")
    let abre = document.getElementById("menu")
    abre.style.display = "flex"
    fecha.style.display = "none"
    menu.style.display = "none"
}
function mudarmapal1() {
    let mapa = document.getElementById("maps")
    mapa.setAttribute("src", "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.621062420408!2d-46.86840432388215!3d-23.510154678835136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cf03d48db7f701%3A0x3a91ff7fad2c2391!2sSENAI%20Barueri!5e0!3m2!1spt-BR!2sbr!4v1723920022622!5m2!1spt-BR!2sbr")

}
function mudarmapal2() {
    let mapa = document.getElementById("maps")
    mapa.setAttribute("src", "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.6731912191894!2d-46.867938079792864!3d-23.508278013123753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cf03d350487333%3A0x8c3fd0c8067ce452!2sFatec%20Barueri!5e0!3m2!1spt-BR!2sbr!4v1724262443136!5m2!1spt-BR!2sbr")

}
function mudarmapal3() {
    let mapa = document.getElementById("maps")
    mapa.setAttribute("src", "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.6731912191894!2d-46.867938079792864!3d-23.508278013123753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cf03d3b0b9c023%3A0xeaa17445318e9a7f!2sGin%C3%A1sio%20de%20Esportes%20Jos%C3%A9%20Corr%C3%AAa!5e0!3m2!1spt-BR!2sbr!4v1724262638488!5m2!1spt-BR!2sbr")

}
function mudarmapal4() {
    let mapa = document.getElementById("maps")
    mapa.setAttribute("src", "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1829.2732256100783!2d-46.87582026346533!3d-23.512840477663893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cf03d988f682b5%3A0x673f02ef13572139!2sTerminal%20de%20Barueri!5e0!3m2!1spt-BR!2sbr!4v1724262681852!5m2!1spt-BR!2sbr")

}
function topo() {
    window.scrollTo({
      top: 150,
      behavior: 'smooth'
    })
  }
function tela(){
    let fecha = document.getElementById("fecha")
    let menu = document.getElementById("benu")
    let abre = document.getElementById("menu")
    if(innerWidth < 1024){
        abre.style.display = "block"
        fecha.style.display = "none"
        menu.style.display = "none"
    } else {
        abre.style.display = "none"
        fecha.style.display = "none"
        menu.style.display = "flex"
    }
    window.addEventListener("resize",  tela())
}
