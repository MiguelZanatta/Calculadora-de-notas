function validarNota(valor) {
    return !isNaN(valor) && valor >= 0 && valor <= 10;
}

function calcularMedia() {
    let a1 = parseFloat(document.getElementById('atividade1').value);
    let p1 = parseFloat(document.getElementById('prova1').value);
    let pi = parseFloat(document.getElementById('provaIntegrada').value);
    let a2 = parseFloat(document.getElementById('atividade2').value);
    let p2 = parseFloat(document.getElementById('prova2').value);

    let resultado = document.getElementById('resultado');

    if (!validarNota(a1) || !validarNota(p1) || !validarNota(pi) || !validarNota(a2) || !validarNota(p2)) {
        resultado.innerHTML = "Preencha tudo corretamente (0 a 10)";
        return;
    }

    let n1 = (a1 + p1) / 2;
    let n2 = pi;
    let n3 = (a2 + p2) / 2;

    let media = (n1 + n2 + n3) / 3;

    let situacao = media >= 7 ? "Aprovado" : "Reprovado";

    resultado.innerHTML = `Média: ${media.toFixed(2)} - ${situacao}`;
}