let campoNome = document.querySelector("#nomeUsuario");
let btnMostrar = document.querySelector("#btnMostrar");
let mensagem = document.querySelector("#mensagem");

btnMostrar.addEventListener("click", () => {
    let nome = campoNome.value;
    if (nome.length < 3) {
        mensagem.innerText = "O nome é muito pequeno";
    } else {
        mensagem.innerText = `Olá ${nome} seja bem vindo`;
    }
});