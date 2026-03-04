const abrir = document.getElementById("botao");
const modal = document.querySelector("#modal");

function abrirfechar(){
    modal.classList.toggle("show");
}
abrir.addEventListener("click", () => {
    abrirfechar();
})

function botao(){
    alert("Cadastro feito");
    window.location.href = "enviar.html"
}


function nome(){
    var nome = document.getElementById("nome").value
    localStorage.setItem("nome",nome)
}

function email(){
    var email= document.getElementById("email").value
    localStorage.setItem("email",email)
}
function tel() {
    var tel_formatado = document.getElementById("tel").value
    if (tel_formatado[0] != "(") {
        if (tel_formatado[0] != undefined) {
            document.getElementById("tel").value = "(" + tel_formatado[0];
        }
    }

    if (tel_formatado[3] != ")") {
        if (tel_formatado[3] != undefined) {
            document.getElementById("tel").value = tel_formatado.slice(0, 3) + ")" + tel_formatado[3]
        }
    }

    if (tel_formatado[4] != " ") {
        if (tel_formatado[4] != undefined) {
            document.getElementById("tel").value = tel_formatado.slice(0, 4) + " " + tel_formatado[4]
        }
    }

    if (tel_formatado[6] != " ") {
        if (tel_formatado[6] != undefined) {
            document.getElementById("tel").value = tel_formatado.slice(0, 6) + " " + tel_formatado[6]
        }
    }

    if (tel_formatado[11] != "-") {
        if (tel_formatado[11] != undefined) {
            document.getElementById("tel").value = tel_formatado.slice(0, 11) + "-" + tel_formatado[11]
        }
    }

    var tel = document.getElementById("tel").value
    localStorage.setItem("tel",tel)
}

function cpf() {
    var cpf_formatado = document.getElementById("cpf").value
    if (cpf_formatado[3] != ".") {
        if (cpf_formatado[3] != undefined) {
            document.getElementById("cpf").value = cpf_formatado.slice(0, 3) + "." + cpf_formatado[3];
        }
    }

    if (cpf_formatado[7] != ".") {
        if (cpf_formatado[7] != undefined) {
            document.getElementById("cpf").value = cpf_formatado.slice(0, 7) + "." + cpf_formatado[7]
        }
    }

    if (cpf_formatado[11] != "-") {
        if (cpf_formatado[11] != undefined) {
            document.getElementById("cpf").value = cpf_formatado.slice(0, 11) + "-" + cpf_formatado[11]
        }
    }
    var cpf = document.getElementById("cpf").value
    localStorage.setItem("cpf",cpf)
}

function senha() {
    var senha = document.getElementById("senha").value
    localStorage.setItem("senha",senha)
}
