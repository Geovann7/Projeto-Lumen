<?php
include_once("conexao.php");

session_start(); 

$retorno = [];

if (!isset($_POST['login']) || !str_ends_with($_POST['login'], "@pucpr.edu.br")) {
    echo json_encode([
        "msg" => "Apenas emails @pucpr.edu.br são permitidos",
        "value" => false
    ]);
    exit;
}

if (isset($_POST['login']) && isset($_POST['senha'])) {
    $login = $_POST['login'];
    $senha = $_POST['senha'];

    $stmt = $conexao->prepare("SELECT nome_usuario,sobrenome_usuario, matricula_usuario,curso_usuario,telefone_usuario,email_usuario,senha_usuario FROM usuario WHERE email_usuario=? AND senha_usuario=?");
    $stmt->bind_param("ss", $login, $senha);
    $stmt->execute();

    $resultado = $stmt->get_result();

    if ($resultado->num_rows > 0) {
        $tabela = $resultado->fetch_assoc();

        $_SESSION['login'] = $login;
        $_SESSION['nome'] = $tabela['nome_usuario'];

        $retorno['msg'] = "Login autenticado";
        $retorno['value'] = true;
    } else {
        $retorno['msg'] = "Usuário/senha incorretos";
        $retorno['value'] = false;
    }

    $stmt->close();
}


$conexao->close();

header("Content-Type: application/json; charset=UTF-8");
echo json_encode($retorno);
exit;