// STATES
const q0 = 0, q25 = 25, q50 = 50;
const alphabet = [q0, q25, q50];

let total = q0;
let statusSeq = `q${q0}`;
let finished = false;

console.log(`Monto inicial: ${q0}`);

while(!finished){
  newIncome = parseInt(prompt("Ingrese moneda:"));
  
  console.log(`Se han ingresado $0.${newIncome}`);
  
  if (!alphabet.includes(newIncome)) throw new Error("Ingreso no valido, devolviendo...");

  if (total === q0 && newIncome === q25){
    total += q25;
  } else if (total === q25 && newIncome === q25){
    total += q25;
  } else if (total === q0 && newIncome === q50){
    total += q50;
  }

  if(total === q50){
    finished = true;
  }

  if(total > q50) throw new Error("Monto sobrepasa máximo, devolviendo...");
  console.log(`Monto total acumulado: ${total}`);
  statusSeq += `-(${newIncome})-> q${total}`;
}

alert(`Monto completado. Secuencia de estados: ${statusSeq}`);
