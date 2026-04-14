<?php
session_start();
include("conexao.php");

$email = $_SESSION['login'];

$stmt = $conexao->prepare("DELETE FROM usuario WHERE email_usuario=?");
$stmt->bind_param("s", $email);
$stmt->execute();

session_destroy();

echo json_encode(["ok" => true]);
?>