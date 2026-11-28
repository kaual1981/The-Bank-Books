<?php
session_start();
require_once "conexao.php";
header("Content-Type: application/json; charset=UTF-8");

$acao = $_POST["acao"] ?? $_GET["acao"] ?? "";

if ($acao === "status") {
    echo json_encode([
        "logado" => isset($_SESSION["id_usuario"]),
        "nome"   => $_SESSION["nome_usuario"] ?? null
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($acao === "logout") {
    session_destroy();
    echo json_encode(["sucesso" => true]);
    exit;
}

if ($acao === "login") {
    $email = trim($_POST["email"] ?? "");
    $senha = $_POST["senha"] ?? "";

    $stmt = $conexao->prepare(
        "SELECT id_usuario, nome, senha_hash FROM usuarios WHERE email = ?"
    );
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $usuario = $stmt->get_result()->fetch_assoc();

    if ($usuario && password_verify($senha, $usuario["senha_hash"])) {
        $_SESSION["id_usuario"]   = $usuario["id_usuario"];
        $_SESSION["nome_usuario"] = $usuario["nome"];
        echo json_encode(
            ["sucesso" => true, "nome" => $usuario["nome"]],
            JSON_UNESCAPED_UNICODE
        );
    } else {
        echo json_encode(["sucesso" => false, "erro" => "E-mail ou senha incorretos."]);
    }

    $stmt->close();
    $conexao->close();
    exit;
}

echo json_encode(["sucesso" => false, "erro" => "Ação inválida."]);
