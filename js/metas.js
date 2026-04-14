function carregarMetas() {
  fetch("../php/metas.php")
    .then(response => response.json())
    .then(data => {
      let lista = document.getElementById("lista");
      lista.innerHTML = "";
      if (data.length === 0) {
        lista.innerHTML = "<p>Nenhuma meta encontrada.</p>";
      } else {
        data.forEach(meta => {
          lista.innerHTML += `
            <div class="meta">
            <div class="meta-content">
                <div class="meta-titulo">${meta.titulo}</div>
                <div class="meta-descricao">${meta.descricao}</div>
                <div class="meta-data">${meta.data_meta ?? "Sem data"}</div>
            </div>
            <div class="acoes">
                <button onclick="editarMeta(${meta.id}, '${meta.titulo}', '${meta.descricao}', '${meta.data_meta}')">Editar</button>
                <button onclick="excluirMeta(${meta.id})">Excluir</button>
                </div>
            </div>
        `;
        });
      }
    })
    .catch(error => console.error("Erro ao carregar metas:", error));
}

document.getElementById("formMeta").addEventListener("submit", function(e) {
  e.preventDefault();
  let formData = new FormData(this);
  formData.append("acao", "adicionar");

  fetch("../php/metas.php", { method: "POST", body: formData })
    .then(response => response.json())
    .then(data => {
      alert("Meta adicionada com sucesso!");
      carregarMetas();
    })
    .catch(error => console.error("Erro ao adicionar meta:", error));
});

function excluirMeta(id) {
  let formData = new FormData();
  formData.append("acao", "excluir");
  formData.append("id", id);

  fetch("../php/metas.php", { method: "POST", body: formData })
    .then(response => response.json())
    .then(data => {
      alert("Meta excluída!");
      carregarMetas();
    })
    .catch(error => console.error("Erro ao excluir meta:", error));
}

function editarMeta(id, titulo, descricao, data_meta) {
  let novoTitulo = prompt("Novo título:", titulo);
  let novaDescricao = prompt("Nova descrição:", descricao);
  let novaData = prompt("Nova data (AAAA-MM-DD):", data_meta);

  if (novoTitulo !== null) {
    let formData = new FormData();
    formData.append("acao", "editar");
    formData.append("id", id);
    formData.append("titulo", novoTitulo);
    formData.append("descricao", novaDescricao);
    formData.append("data_meta", novaData);

    fetch("../php/metas.php", { method: "POST", body: formData })
      .then(response => response.json())
      .then(data => {
        alert("Meta editada!");
        carregarMetas();
      })
      .catch(error => console.error("Erro ao editar meta:", error));
  }
}

// Carrega metas ao abrir a página
carregarMetas();

document.getElementById("account").addEventListener("click", function () {
  window.location.href = "usuario.html";
});
