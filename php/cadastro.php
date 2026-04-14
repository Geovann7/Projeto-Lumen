<?php
include_once("conexao.php");

//recebe post
$nome = $_POST['nome'];
$sobrenome = $_POST['sobrenome'];
$matricula = $_POST['matricula'];
$curso = $_POST['curso'];
$telefone = $_POST['telefone'];
$login = $_POST['login'];
$senha = $_POST['senha'];

if (!str_ends_with($login, "@pucpr.edu.br")) {
    echo json_encode([
        "msg" => "Email inválido. Use @pucpr.edu.br",
        "value" => false
    ]);
    exit;
}

// insere
$stmt = $conexao->prepare("INSERT INTO usuario(nome_usuario, sobrenome_usuario, matricula_usuario, curso_usuario, telefone_usuario, email_usuario, senha_usuario) VALUES ( ?, ?, ?, ?, ?, ?, ?)");

$stmt->bind_param("sssssss", $nome, $sobrenome, $matricula, $curso, $telefone, $login, $senha);
$stmt->execute();
$stmt->close();
$conexao->close();

//retorna json
echo json_encode(["msg" => "Cadastro realizado com sucesso!", "value" => true]);
?>
