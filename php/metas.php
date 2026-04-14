<?php
include("conexao.php");

$usuario_id = 1;

// Adicionar meta
if (isset($_POST['acao']) && $_POST['acao'] == 'adicionar') {
    $titulo = $_POST['titulo'];
    $descricao = $_POST['descricao'];
    $data_meta = $_POST['data_meta'];

    $stmt = $conexao->prepare("INSERT INTO metas (usuario_id, titulo, descricao, data_meta) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("isss", $usuario_id, $titulo, $descricao, $data_meta);
    $stmt->execute();
}

// Editar meta
if (isset($_POST['acao']) && $_POST['acao'] == 'editar') {
    $id = $_POST['id'];
    $titulo = $_POST['titulo'];
    $descricao = $_POST['descricao'];

    $data_meta = $_POST['data_meta'];

    $stmt = $conexao->prepare("UPDATE metas SET titulo=?, descricao=?, data_meta=? WHERE id=? AND usuario_id=?");
    $stmt->bind_param("sssii", $titulo, $descricao, $data_meta, $id, $usuario_id);
    $stmt->execute();
}

// Excluir meta
if (isset($_POST['acao']) && $_POST['acao'] == 'excluir') {
    $id = $_POST['id'];

    $stmt = $conexao->prepare("DELETE FROM metas WHERE id=? AND usuario_id=?");
    $stmt->bind_param("ii", $id, $usuario_id);
    $stmt->execute();
}

// Listar metas
$result = $conexao->query("SELECT * FROM metas WHERE usuario_id=$usuario_id ORDER BY criado_em DESC");
$metas = [];
while ($row = $result->fetch_assoc()) {
    $metas[] = $row;
}

header('Content-Type: application/json');
echo json_encode($metas);
exit;
?>
