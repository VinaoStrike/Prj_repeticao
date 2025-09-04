let numeroU1, numeroU2, contador, mensagem = "";

function contagemFor() {

    numeroU1 = parseInt(prompt("Digite o primeiro número"));

    numeroU2 = parseInt(prompt("Digite o segundo número"));

    if (isNaN(numeroU1) || isNaN(numeroU2)) {
        alert("Por favor, digite um número válido.");
        return;
    }

    if (numeroU2 <= numeroU1) {
        alert("O segundo número deve ser maior que o primeiro. Insira novamente");
        return;
    }

    mensagem = "";

    mensagem += numeroU1  + " - Início\n";

    for (contador = numeroU1 + 1; contador < numeroU2; contador++) {
    
        mensagem += contador + "\n";
    }
        mensagem += numeroU2 + "- FIM. ";

        alert(mensagem);
    }


















