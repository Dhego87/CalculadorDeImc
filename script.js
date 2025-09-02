function calcularIMC() {
    // Pegando os valores dos inputs
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    // Verifica se os valores são válidos
    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        alert("Por favor, insira valores válidos!");
        return;
    }

    // Calcula o IMC
    let imc = peso / (altura * altura);

    // Exibe o valor do IMC com 2 casas decimais
    document.getElementById("resultadoIMC").innerText = `Seu IMC é: ${imc.toFixed(2)}`;

    // Classificação
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    // Mostra a classificação
    document.getElementById("classificacao").innerText = classificacao;
}
