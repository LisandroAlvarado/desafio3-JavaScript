const fondo = document.getElementById('ele1')

function pintar(fondo, color = 'green') {
    fondo.style.backgroundColor = color
}

fondo.addEventListener('click', function () {
    pintar(fondo, 'yellow')
})