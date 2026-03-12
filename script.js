let campoItem = document.querySelector("#novoItem");
let btnAdicionar = document.querySelector("#btnAdicionar");
let lista = document.querySelector("#listaItens");

btnAdicionar.addEventListener("click", ()=>{

    let item = campoItem.value;

    lista.innerHTML += `<li>${item}</li>`;

});