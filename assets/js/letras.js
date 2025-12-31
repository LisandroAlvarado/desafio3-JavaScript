let colorActual = ''

const keyDiv = document.getElementById('key')

document.addEventListener('keydown', function (event) {
    if (event.key === "a" || event.key === "A") {
        colorActual = 'pink'
        keyDiv.style.backgroundColor = colorActual
    }

    else if (event.key === "s" || event.key === "S") {
        colorActual = 'orange'
        keyDiv.style.backgroundColor = colorActual
    }

    else if (event.key === "d" || event.key === "D") {
        colorActual = 'lightblue'
        keyDiv.style.backgroundColor = colorActual
    }
})



function keyDiv2(color) {
    const nuevoDiv = document.createElement('div')
    nuevoDiv.style.width = "200px";
    nuevoDiv.style.height = "200px";
    nuevoDiv.style.border = "3px solid black";
    nuevoDiv.style.backgroundColor = color

    document.body.appendChild(nuevoDiv);
}


document.addEventListener('keydown', function (event) {
    if (event.key === "q" || event.key === "Q") {
        keyDiv2('purple');
    } else if (event.key === "w" || event.key === "W") {
        keyDiv2('grey');
    } else if (event.key === "e" || event.key === "E") {
        keyDiv2('brown');
    }
});








