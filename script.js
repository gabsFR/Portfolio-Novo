const body = document.querySelector('body')
const form = document.querySelector('#formPreferencias')
const tema = document.querySelector('#tema')

const temaSalvo = localStorage.getItem('tema')
if (tema) {
    aplicarTema(temaSalvo)
}

form.addEventListener('submit', function (evento) {

    evento.preventDefault()
    const temaSelecionado = tema.value
    aplicarTema(temaSelecionado)

    localStorage.setItem('tema', temaSelecionado)

})

function aplicarTema(temaSelecionado) {

    body.classList.remove("claro", "escuro")
    body.classList.add(temaSelecionado)

    tema.value = temaSelecionado

}

function salvarTema(tema) {
    localStorage.setItem('tema', tema)
}
