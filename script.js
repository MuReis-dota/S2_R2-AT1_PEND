let inputTarefa = document.querySelector("#inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let listaTarefas = document.querySelector("#listaTarefas");
let mensagem = document.querySelector("#mensagem");

btnAdicionar.addEventListener("click", () => {
    let tarefa = inputTarefa.value;
    if (tarefa === "") {
        mensagem.innerText = "Não tem nenhuma tarefa introduzida aqui";
        mensagem.className = "text-danger fw-bold";
    } else {
        let li = document.createElement("li");
        li.innerText = tarefa;
        li.className = "list-group-item";
        listaTarefas.appendChild(li);
        inputTarefa.value = "";
        mensagem.innerText = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success fw-bold";
    }
});