function contagemFor() {

    let numero, contador; mensagem = "CONTAGEM COM FOR: \n";

    numero = parseInt(prompt("Contagem até 500, digite um número menor que 500 e eu direi que é par ou ímpar:"));

    for (contador = numero; contador <= 500; contador = contador + 1) {

        if (contador % 2 === 0) {
            mensagem = mensagem + contador + "  - PAR\n";
        }
        else {
            mensagem = mensagem + contador + " - ÍMPAR\n";
        }

    }

    alert(mensagem);
    console(mensagem);

}

function contagemWhile() {

    let numero, contador; mensagem = "CONTAGEM COM WHILE: \n";

    numero = parseInt(prompt("Contagem até 500, digite um número menor que 500 e eu direi que é par ou ímpar:"));

    contador = numero;

    while (contador <= 500) {
        if (contador % 2 === 0) {
            mensagem = mensagem + contador + " -PAR \n";
        }
        else {
            mensagem = mensagem + contador + " - ÍMPAR \n";
        }
        contador=contador + 1;
    }

    alert(mensagem);
    console(mensagem);

}

function contagemDO() {

    let numero, contador; mensagem = "CONTAGEM COM DO: \n";

    numero = parseInt(prompt("Contagem até 500, digite um número menor que 500 e eu direi que é par ou ímpar:"));

    contador = numero;

    do {
        if (contador % 2 === 0) {
            mensagem = mensagem + contador + " -PAR \n";
        } else {
            mensagem = mensagem + contador + " -IMPAR \n";
        }
        contador = contador + 1;
    } while (contador<=500);

    alert(mensagem);
    console(mensagem);
}