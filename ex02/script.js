let numero, multiplicador, mensagem = "";


function contagemFor() {
    numero = parseInt(prompt("Digite o número da tabuada que você deseja ver:"));


    if (isNaN(numero)) {
        alert("Por favor, digite um número válido.");
        return;
    }


    mensagem = "Tabuada do" + numero + "\n";


    for (multiplicador = 1; multiplicador <= 10; multiplicador++) {
        let resultado = numero * multiplicador;
        mensagem += numero + " x " + multiplicador + " = " + resultado + "\n";
    }


    alert(mensagem);
}