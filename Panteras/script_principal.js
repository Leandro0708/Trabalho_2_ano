import Pessoa from "./pessoa.js";

let form = document.querySelector("#formulario");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  let pessoa = new Pessoa();
  const pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];

  pessoa.setNome(document.getElementById("id_nome").value);
  pessoa.setHorario(document.getElementById("id_horario").value);

  pessoas.push({
    chave: pessoa.getNome(),
    valor: pessoa.getHorario(),
  });

  localStorage.setItem("pessoas", JSON.stringify(pessoas));
  form.reset();
  carregarPessoas();
});

function carregarPessoas() {
  const pessoasLocal = JSON.parse(localStorage.getItem("pessoas")) || [];
  let lista = document.getElementById("listaPessoas");

  if (!lista) {
    lista = document.createElement("div");
    lista.id = "listaPessoas";
    form.after(lista);
  }

  lista.style.display = "block";
  lista.innerHTML = "";

  if (pessoasLocal.length > 0) {
    for (let i = 0; i < pessoasLocal.length; i++) {
      let divPessoa = document.createElement("div");
      divPessoa.setAttribute("class", "classe-pessoa");
      divPessoa.innerHTML = `
                Pessoa: <strong>${pessoasLocal[i].chave}</strong><br>
                Horário: ${pessoasLocal[i].valor}<br>
            `;

      let botaoEditar = document.createElement("button");
      botaoEditar.textContent = "Editar";
      botaoEditar.addEventListener("click", () => editarPessoa(i));
      divPessoa.appendChild(botaoEditar);

      let botaoExcluir = document.createElement("button");
      botaoExcluir.textContent = "Excluir";
      botaoExcluir.addEventListener("click", () => excluirPessoa(i));
      divPessoa.appendChild(botaoExcluir);

      lista.appendChild(divPessoa);
    }
  } else {
    lista.innerHTML = "Nenhuma pessoa cadastrada.";
  }
}

let consultar = document.getElementById("id_consultar");
consultar.addEventListener("click", () => {
  carregarPessoas();
});

function editarPessoa(indice) {
  let dialogTela = document.getElementById("dialogTela");
  let fechar = document.getElementById("fechar");

  let pessoasLocal = JSON.parse(localStorage.getItem("pessoas"));
  let pessoa = pessoasLocal[indice];

  let nome = document.getElementById("id_nome_update");
  let horario = document.getElementById("id_horario_update");

  nome.value = pessoa.chave;
  horario.value = pessoa.valor;

  dialogTela.showModal();

  fechar.onclick = (evento) => {
    evento.preventDefault();
    dialogTela.close();
  };

  let atualizar = document.getElementById("atualizar");
  atualizar.onclick = (evento) => {
    evento.preventDefault();
    atualizarPessoa(nome.value, horario.value, indice);
  };
}

function excluirPessoa(indice) {
  const confirmar = confirm("Tem certeza que deseja excluir este cadastro?");
  if (!confirmar) {
    return; // cancela a exclusão
  }

  let pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];
  pessoas.splice(indice, 1);
  localStorage.setItem("pessoas", JSON.stringify(pessoas));
  carregarPessoas();
}

function atualizarPessoa(nome, horario, indice) {
  const confirmar = confirm("Tem certeza que deseja atualizar este cadastro?");
  if (!confirmar) {
    return; // cancela a exclusão
  }
  if (!nome.trim() || !horario.trim()) {
    alert("Por favor, preencha todos os campos antes de atualizar.");
    return;
  }

  let pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];
  pessoas[indice] = { chave: nome, valor: horario };
  localStorage.setItem("pessoas", JSON.stringify(pessoas));
  carregarPessoas();
}
