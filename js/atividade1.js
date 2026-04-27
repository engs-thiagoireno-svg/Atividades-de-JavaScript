const titulo = document.getElementById('titulo');
const botao = document.getElementById('botao');

botao.addEventListener("click", function() {

    if (titulo.innerText === "Eu Memo") {
        titulo.innerText = "Sumiu";
    } else {
        titulo.innerText = "Eu Memo";
    }

})
