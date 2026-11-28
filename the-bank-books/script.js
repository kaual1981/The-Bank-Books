let trabalhos = [
    {
        titulo: "The Bank Books",
        materia: "TCCs",
        aluno: "João Vitor",
        descricao: "Trabalho sobre os pontos positivos e negativos de armazenamento de trabalhos."
    },

    {
        titulo: "Planetario",
        materia: "Mesas",
        aluno: "Lucas Gabriel",
        descricao: "Pesquisa sobre as principais características da adultização."
    },

    {
        titulo: "Estorage Extreme",
        materia: "Digital ao Extremo",
        aluno: "Kauã Silva",
        descricao: "Estudo sobre sites."
    }
];

let filtroAtual = "Todos";

function mostrarTrabalhos() {

    const container = document.getElementById("listaTrabalhos");
    const pesquisa = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    let filtrados = trabalhos.filter(trabalho => {

        const correspondeMateria =
            filtroAtual === "Todos" ||
            trabalho.materia === filtroAtual;

        const correspondePesquisa =
            trabalho.titulo.toLowerCase().includes(pesquisa) ||
            trabalho.materia.toLowerCase().includes(pesquisa) ||
            trabalho.aluno.toLowerCase().includes(pesquisa);

        return correspondeMateria && correspondePesquisa;
    });

    container.innerHTML = "";

    if (filtrados.length === 0) {
        container.innerHTML = `
            <div class="vazio">
                <h3>Nenhum trabalho encontrado</h3>
                <p>Tente pesquisar outro termo.</p>
            </div>
        `;

        return;
    }

    filtrados.forEach(trabalho => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <div class="card-top">
                <span class="file-icon">📄</span>
                <span class="materia">
                    ${trabalho.materia}
                </span>
            </div>

            <h3>${trabalho.titulo}</h3>

            <p>
                ${trabalho.descricao}
            </p>

            <div class="aluno">
                👤 ${trabalho.aluno}
            </div>

            <a href="#" class="btn-arquivo"
               onclick="abrirArquivo(event)">
                📂 Abrir trabalho
            </a>
        `;

        container.appendChild(card);
    });
}

function filtrar(materia, botao) {

    filtroAtual = materia;

    document
        .querySelectorAll(".categoria")
        .forEach(btn => btn.classList.remove("ativa"));

    botao.classList.add("ativa");

    mostrarTrabalhos();
}

function abrirModal() {
    document
        .getElementById("modal")
        .classList.add("ativo");
}

function fecharModal() {
    document
        .getElementById("modal")
        .classList.remove("ativo");
}

document
    .getElementById("formTrabalho")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const titulo = document
            .getElementById("titulo")
            .value;

        const materia = document
            .getElementById("materia")
            .value;

        const aluno = document
            .getElementById("aluno")
            .value;

        const descricao = document
            .getElementById("descricao")
            .value;

        trabalhos.push({
            titulo,
            materia,
            aluno,
            descricao
        });

        this.reset();

        fecharModal();

        mostrarTrabalhos();
    });

function abrirArquivo(event) {

    event.preventDefault();

    alert(
        "Nesta versão de demonstração, o arquivo ainda não está conectado ao sistema."
    );
}

mostrarTrabalhos();

/* ===== LOGIN ===== */

let usuarioLogado = null;

function abrirLogin() {
    document.getElementById("loginErro").textContent = "";
    document.getElementById("modalLogin").classList.add("ativo");
}

function fecharLogin() {
    document.getElementById("modalLogin").classList.remove("ativo");
}

function atualizarBotaoLogin() {
    document.getElementById("btnLogin").textContent =
        usuarioLogado ? "Sair (" + usuarioLogado + ")" : "Login";
}

function clicarLogin() {
    if (!usuarioLogado) {
        abrirLogin();
        return;
    }

    const dados = new FormData();
    dados.append("acao", "logout");

    fetch("login.php", { method: "POST", body: dados })
        .then(() => {
            usuarioLogado = null;
            atualizarBotaoLogin();
        });
}

document
    .getElementById("formLogin")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const dados = new FormData();
        dados.append("acao", "login");
        dados.append("email", document.getElementById("loginEmail").value);
        dados.append("senha", document.getElementById("loginSenha").value);

        fetch("login.php", { method: "POST", body: dados })
            .then(resposta => resposta.json())
            .then(resultado => {
                if (resultado.sucesso) {
                    usuarioLogado = resultado.nome;
                    atualizarBotaoLogin();
                    this.reset();
                    fecharLogin();
                } else {
                    document.getElementById("loginErro").textContent =
                        resultado.erro || "Não foi possível entrar.";
                }
            })
            .catch(() => {
                document.getElementById("loginErro").textContent =
                    "Erro ao conectar com o servidor.";
            });
    });

// verifica se já existe sessão ativa
fetch("login.php?acao=status")
    .then(resposta => resposta.json())
    .then(resultado => {
        if (resultado.logado) {
            usuarioLogado = resultado.nome;
            atualizarBotaoLogin();
        }
    })
    .catch(() => {});
