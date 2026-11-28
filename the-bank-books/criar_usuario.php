<?php
// Rode UMA vez no navegador: http://localhost/the-bank-books/criar_usuario.php
// Depois APAGUE este arquivo.
require_once "conexao.php";

$nome  = "Admin";
$email = "admin@ceep.com";
$senha = "123456";

$hash = password_hash($senha, PASSWORD_DEFAULT);

$stmt = $conexao->prepare(
    "INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)"
);
$stmt->bind_param("sss", $nome, $email, $hash);

if ($stmt->execute()) {
    echo "Usuário criado! E-mail: $email | Senha: $senha<br>Agora apague este arquivo.";
} else {
    echo "Erro (talvez o usuário já exista): " . $stmt->error;
}
