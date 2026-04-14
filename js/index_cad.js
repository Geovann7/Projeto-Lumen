document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("cadsr").addEventListener('click', function () {
        cadsr();
    });

});


async function cadsr() {
    var Nome = document.getElementById("nome").value;
    var Sobrenome = document.getElementById("sobrenome").value;
    var Matricula = document.getElementById("matricula").value;
    var Curso = document.getElementById("curso").value;
    var Telefone = document.getElementById("telefone").value;

    var login = document.getElementById("login").value;
    var senha = document.getElementById("senha").value;

    const mnsg = document.getElementById("mnsg");

    if (login && senha && Nome && Sobrenome && Matricula && Curso && Telefone) {

        if (!login.endsWith("@pucpr.edu.br")) {
            mnsg.innerHTML = "Use um email institucional (@pucpr.edu.br)";
            mnsg.style.color = "red";
            return;
        }

        const fd = new FormData();
        fd.append('nome', Nome);
        fd.append('sobrenome', Sobrenome);
        fd.append('matricula', Matricula);
        fd.append('curso', Curso);
        fd.append('telefone', Telefone);
        fd.append('login', login);
        fd.append('senha', senha);

        try {
            await fetch('../php/cadastro.php', {
                method: "POST",
                body: fd
            });

            alert("Cadastro realizado com sucesso!");
            window.location.href = "index.html";

        } catch {
            mnsg.innerHTML = "Erro ao conectar com o servidor!";
            mnsg.style.color = "red";
        }

    } else {
        mnsg.innerHTML = "Preencha todos os campos!";
        mnsg.style.color = "red";
    }
}
