<?php
require_once "conexao.php";
header("Content-Type: application/json; charset=UTF-8");

$sql = "SELECT
            t.id_tcc,
            t.titulo,
            t.autor,
            t.resumo,
            t.orientador,
            t.ano_publicacao,
            c.nome_curso,
            a.id_arquivo
        FROM tccs t
        LEFT JOIN turmas tu ON t.id_turma = tu.id_turma
        LEFT JOIN cursos c ON tu.id_curso = c.id_curso
        LEFT JOIN arquivos a ON t.id_tcc = a.id_tcc
        ORDER BY t.data_cadastro DESC";

$resultado = $conexao->query($sql);

$trabalhos = [];
while ($linha = $resultado->fetch_assoc()) {
    $trabalhos[] = $linha;
}

echo json_encode($trabalhos, JSON_UNESCAPED_UNICODE);

$conexao->close();
