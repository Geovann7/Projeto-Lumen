<?php
session_start();
include("conexao.php");

if (isset($_SESSION['login'])) {
    $email = $_SESSION['login'];

    $stmt = $conexao->prepare("SELECT nome_usuario, sobrenome_usuario, matricula_usuario, curso_usuario, telefone_usuario, email_usuario, senha_usuario FROM usuario WHERE email_usuario=?");
    $stmt->bind_param("s", $email);
    $stmt->execute();

    $res = $stmt->get_result();
    $user = $res->fetch_assoc();

    echo json_encode([
        "logado" => true,
        "nome" => $user['nome_usuario'],
        "sobrenome" => $user['sobrenome_usuario'],
        "matricula" => $user['matricula_usuario'],
        "curso" => $user['curso_usuario'],
        "telefone" => $user['telefone_usuario'],
        "email" => $user['email_usuario']
    ]);
} else {
    echo json_encode(["logado" => false]);
}
?>