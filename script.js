
const form = document.getElementById("formAdocao");


form.addEventListener("submit", function(event) {

    
    event.preventDefault();


    let nome = document.getElementById("nome").value;
    let idade = document.getElementById("idade").value;
    let cpf = document.getElementById("cpf").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let cidade = document.getElementById("cidade").value;
    let horas = document.getElementById("horas").value;
    let motivo = document.getElementById("motivo").value;
    let termo = document.getElementById("termo").checked;

    
    let moradia = document.querySelector('input[name="moradia"]:checked');
    let quintal = document.querySelector('input[name="quintal"]:checked');
    let pet = document.querySelector('input[name="pet"]:checked');

   
    if (nome.length < 3) {
        alert("Nome inválido");
        return;
    }

    
    if (idade < 18) {
        alert("Você precisa ter 18 anos ou mais");
        return;
    }

   
    if (!email.includes("@")) {
        alert("Email inválido");
        return;
    }

    
    if (telefone.length < 8) {
        alert("Telefone inválido");
        return;
    }

    
    if (cidade.trim() === "") {
        alert("Cidade é obrigatória");
        return;
    }

    
    if (motivo.length < 10) {
        alert("Explique melhor o motivo da adoção");
        return;
    }

    
    if (!moradia) {
        alert("Selecione o tipo de moradia");
        return;
    }

    if (!quintal) {
        alert("Informe se possui quintal");
        return;
    }

    if (!pet) {
        alert("Informe se já teve pet");
        return;
    }

    
    if (moradia.value === "apartamento" && quintal.value === "sim") {
        alert("Quem mora em apartamento não pode ter quintal");
        return;
    }

    
    if (horas > 8) {
        alert("O animal ficará muito tempo sozinho!");
    }

    
    if (pet.value === "nao") {
        alert("A ONG poderá acompanhar a adaptação do animal");
    }

    
    let motivoLower = motivo.toLowerCase();
    if (motivoLower === "quero" || motivoLower === "porque sim") {
        alert("Motivo inválido, seja mais específico");
        return;
    }

   
    let cpfs = ["123", "456", "789"];
    if (cpfs.includes(cpf)) {
        alert("CPF já cadastrado");
        return;
    }

    
    if (!termo) {
        alert("Você precisa aceitar o termo");
        return;
    }

    
    alert("Cadastro realizado com sucesso!");
});