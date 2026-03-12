let inputTarefa = document.querySelector("#inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let listaTarefas = document.querySelector("#listaTarefas");
let mensagem = document.querySelector("#mensagem");

btnAdicionar.addEventListener("click", ()=>{

    let tarefa = inputTarefa.value;

    if (tarefa === "") {

        mensagem.innerText = "Tarefa vazia!";
        mensagem.className = "text-danger fw-bold";

    } else {

        let li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between";

        li.innerText = tarefa;

        let btnRemover = document.createElement("button");
        btnRemover.innerText = "Remover";
        btnRemover.className = "btn btn-danger btn-sm";

        btnRemover.addEventListener("click", ()=>{
            li.remove();
        });

        li.appendChild(btnRemover);

        listaTarefas.appendChild(li);

        inputTarefa.value = "";

        mensagem.innerText = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success fw-bold";

    }

});