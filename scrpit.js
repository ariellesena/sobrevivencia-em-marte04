let oxigenio = (prompt("Insira a quantidade de oxigenio restante (em litros):"));
let pessoas = Number(prompt("insira a quantidade de pessoas em marte:"));
const consumoDiario = 15; // litros por pessoa.

// consumo total é baseado na quantidade de pessoas multiplicando pelo consumo diario por pessoa.
let consumoTotalBase = pessoas * consumoDiario;
let diasRestantes = oxigenio / consumoTotalBase;

alert(`Relatorio de Marte: restam ${diasRestantes.tofixed(0)} dias de oxigenio!`);

alert("oii");