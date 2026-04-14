<?php
session_start();
include("conexao.php");

header('Content-Type: application/json');

if (!isset($_SESSION['login'])) {
    echo json_encode(["erro" => "Usuário não logado"]);
    exit;
}

$email = $_SESSION['login'];

// PEGAR DADOS (evitar undefined)
$nome = $_POST['nome'] ?? '';
$sobrenome = $_POST['sobrenome'] ?? '';
$matricula = $_POST['matricula'] ?? '';
$curso = $_POST['curso'] ?? '';
$telefone = $_POST['telefone'] ?? '';
$senha = $_POST['senha'] ?? '';

// SE NÃO DIGITAR SENHA, NÃO ALTERA
if (!empty($senha)) {
    $stmt = $conexao->prepare("UPDATE usuario SET 
        nome_usuario=?, 
        sobrenome_usuario=?, 
        matricula_usuario=?, 
        curso_usuario=?, 
        telefone_usuario=?, 
        senha_usuario=? 
        WHERE email_usuario=?");

    $stmt->bind_param("sssssss", $nome, $sobrenome, $matricula, $curso, $telefone, $senha, $email);

} else {
    $stmt = $conexao->prepare("UPDATE usuario SET 
        nome_usuario=?, 
        sobrenome_usuario=?, 
        matricula_usuario=?, 
        curso_usuario=?, 
        telefone_usuario=? 
        WHERE email_usuario=?");

    $stmt->bind_param("ssssss", $nome, $sobrenome, $matricula, $curso, $telefone, $email);
}

if ($stmt->execute()) {
    echo json_encode(["ok" => true]);
} else {
    echo json_encode(["erro" => $stmt->error]);
}

$stmt->close();
$conexao->close();
?>