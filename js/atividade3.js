const input = document.getElementById("input");
const botao = document.getElementById("btn");
const lista = document.getElementById("lista");

botao.onclick = function() {

    const li = document.createElement("li"); 
    li.textContent = input.value;

    lista.appendChild(li); 

    input.value = ""; 
}