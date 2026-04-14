function carregarUsuario() {
  fetch("../php/usuario_dados.php")
    .then(res => res.json())
    .then(data => {
      if (data.logado) {

        // MOSTRAR BONITINHO
        document.getElementById("dadosUsuario").innerHTML = `
          <p><strong>Nome:</strong> ${data.nome}</p>
          <p><strong>Sobrenome:</strong> ${data.sobrenome}</p>
          <p><strong>Matrícula:</strong> ${data.matricula}</p>
          <p><strong>Curso:</strong> ${data.curso}</p>
          <p><strong>Telefone:</strong> ${data.telefone}</p>
          <p><strong>Email:</strong> ${data.email}</p>
        `;

        // PREENCHER FORM
        document.getElementById("nome").value = data.nome;
        document.getElementById("sobrenome").value = data.sobrenome;
        document.getElementById("matricula").value = data.matricula;
        document.getElementById("curso").value = data.curso;
        document.getElementById("telefone").value = data.telefone;

      }
    });
}
      
document.getElementById("formEditar").addEventListener("submit", function(e){
  e.preventDefault();

  let fd = new FormData(this);

  fetch("../php/editar_usuario.php", {
    method: "POST",
    body: fd
  })
    .then(res => res.json())
    .then(data => {
    console.log(data);

  if (data.ok) {
    alert("Dados atualizados!");
    location.reload();
  } else {
    alert("Erro: " + data.erro);
  }
});
});

function excluirConta() {
  if (confirm("Tem certeza que deseja excluir sua conta?")) {
    fetch("../php/excluir_usuario.php")
      .then(() => {
        alert("Conta excluída!");
        window.location.href = "index.html";
      });
  }
}

function logout() {
  fetch("../php/logout.php")
    .then(() => {
      window.location.href = "index.html";
    });
}

carregarUsuario();

document.getElementById("btnEditar").addEventListener("click", function () {
  document.getElementById("dadosUsuario").style.display = "none";
  document.getElementById("btnEditar").style.display = "none";
  document.getElementById("formEditar").style.display = "block";


  document.getElementById("btnEditar").style.display = "none";
  document.getElementById("btnSalvar").style.display = "block";
});

document.getElementById("cancelar").addEventListener("click", function () {
  document.getElementById("formEditar").style.display = "none";
  document.getElementById("dadosUsuario").style.display = "block";
  document.getElementById("btnEditar").style.display = "block";
});

function voltarPagina() {
  window.location.href = "metas.html";
}