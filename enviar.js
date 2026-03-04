addEventListener("DOMContentLoaded", () => {

    var nomerecebido = localStorage.getItem("nome")
    document.getElementById("nome").innerHTML = nomerecebido
    var emailrecebido = localStorage.getItem("email")
    document.getElementById("email").innerHTML = emailrecebido
    var telrecebido = localStorage.getItem("tel")
    document.getElementById("tel").innerHTML = telrecebido
    var cpfrecebido = localStorage.getItem("cpf")
    document.getElementById("cpf").innerHTML = cpfrecebido
    var senharecebido = localStorage.getItem("senha")
    document.getElementById("senha").innerHTML = senharecebido
})