function executar(opcao) {

    
    if (opcao === 2) {
        let soma = 0;
        let quantidade = 0;

        while (true) {
            let numero = Number(prompt("Digite um número (0 para parar):"));

            if (numero === 0) {
                break;
            }

            soma += numero;
            quantidade++;
        }

        if (quantidade === 0) {
            alert("Nenhum número informado.");
            return;
        }

        let media = soma / quantidade;
        alert("Média: " + media.toFixed(2));
    }


    else if (opcao === 3) {
        let maior = null;

        while (true) {
            let numero = Number(prompt("Digite um número (0 para parar):"));

            if (numero === 0) {
                break;
            }

            if (maior === null || numero > maior) {
                maior = numero;
            }
        }

        if (maior === null) {
            alert("Nenhum número informado.");
            return;
        }

        alert("Maior número: " + maior);
    }


    else if (opcao === 4) {
        let a = Number(prompt("Digite o valor de a:"));
        let b = Number(prompt("Digite o valor de b:"));
        let c = Number(prompt("Digite o valor de c:"));

        if (a === 0 && b === 0 && c === 0) {
            alert("Igualdade confirmada: 0 = 0");
        }

        else if (a === 0 && b === 0 && c !== 0) {
            alert("Coeficientes informados incorretamente");
        }

        else if (a === 0 && b !== 0) {
            let x = -c / b;
            alert("Esta é uma equação de primeiro grau: x = " + x);
        }

        else {
            let delta = (b * b) - (4 * a * c);

            if (delta < 0) {
                alert("Esta é uma equação de segundo grau. Esta equação não possui raízes reais. Delta = " + delta);
            }

            else if (delta === 0) {
                let x = -b / (2 * a);
                alert("Esta é uma equação de segundo grau. Esta equação possui duas raízes reais iguais: x' = x'' = " + x);
            }

            else {
                let x1 = (-b + Math.sqrt(delta)) / (2 * a);
                let x2 = (-b - Math.sqrt(delta)) / (2 * a);

                alert("Esta é uma equação de segundo grau. Esta equação possui duas raízes reais diferentes: delta = " + delta + ", x' = " + x1.toFixed(2) + ", x'' = " + x2.toFixed(2));
            }
        }
    }
}