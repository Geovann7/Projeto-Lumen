document.getElementById("entrar").addEventListener('click', function () {
    login();
});

async function login() {
    var login = document.getElementById("email").value;
    var senha = document.getElementById("senha").value;

    const fd = new FormData();
    fd.append('login', login);
    fd.append('senha', senha);

    const mnsg = document.getElementById("mnsg");

    if (!login.endsWith("@pucpr.edu.br")) {
    mnsg.innerHTML = "Apenas emails @pucpr.edu.br são permitidos";
    mnsg.style.color = "red";
    return;
}

    if (login && senha) {
        try {

            const retorno = await fetch('../php/login.php', {
                method: "POST",
                body: fd
            });

            const resposta = await retorno.json();
            console.log(resposta);

            if (resposta.value) {
                alert(resposta.msg);
                window.location.href = "metas.html";
            } else {
                mnsg.innerHTML = resposta.msg;
                mnsg.style.color = "red";
            }

        } catch (error) {
            mnsg.innerHTML = "Erro ao conectar com o servidor.";
            mnsg.style.color = "red";
        }
    } else {
        mnsg.innerHTML = "Preencha todos os campos!";
        mnsg.style.color = "red";
    }
}