
// PODER 1: SAUDAÇÃO AUTOMÁTICA

const hora = new Date().getHours();

let saudacao = "";

if (hora >= 5 && hora < 12) {
    saudacao = "Bom dia!";
} else if (hora >= 12 && hora < 18) {
    saudacao = "Boa tarde!";
} else {
    saudacao = "Boa noite!";
}

window.addEventListener("load", function() {
    alert(saudacao + " Seja bem-vindo ao meu portfólio!");
});


// PODER 2: COPIAR E-MAIL

const botao = document.getElementById("copyEmail");
const feedback = document.getElementById("feedback");

botao.addEventListener("click", async function() {

    const email = "josue.7834483@gmail.com";

    try {
        await navigator.clipboard.writeText(email);
        feedback.textContent = "E-mail copiado com sucesso!";
    } catch (erro) {
        feedback.textContent = "E-mail: " + email;
    }

});
