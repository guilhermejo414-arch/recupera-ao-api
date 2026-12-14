
async function buscarUsuario() {
    try {
        const resposta = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        const usuario = await resposta.json();

        console.log("=== DADOS DO USUÁRIO ===");
        console.log("Nome:", usuario.name);
        console.log("E-mail:", usuario.email);
        console.log("Cidade:", usuario.address.city);
        console.log("Empresa:", usuario.company.name);

    } catch (erro) {
        console.log("Erro ao buscar usuário:", erro);
    }
}

buscarUsuario();
