document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formCadastro");

    if (!formulario) return;

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const cpf = document.getElementById("cpf").value.replace(/\D/g, "");
        const data = document.getElementById("data").value;
        const telefone = document.getElementById("telefone").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;

        if (nome === "") {
            alert("Informe o nome completo.");
            return;
        }

        if (cpf.length !== 11) {
            alert("Informe o CPF!.");
            return;
        }

        if (data === "") {
            alert("Informe a data de nascimento.");
            return;
        }

        if (telefone === "") {
            alert("Informe o telefone.");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("Digite um e-mail válido.");
            return;
        }

        if (senha.length < 6) {
            alert("A senha deve possuir pelo menos 6 caracteres.");
            return;
        }

        alert("Cliente cadastrado com sucesso!");

        formulario.reset();
    });

});