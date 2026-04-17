function concatenacion(l1, l2){
  resultado = [];

  for (let x of l1) {
    for (let y of l2){
      nueva = x + y;
      resultado.push(nueva);
    }
  }

  return resultado;
}

// Ejemplo
const l1 = ["ab", "ba"], l2 = ["aa", "bb"];
console.log(`Lenguaje 1: ${l1}, Lenguaje 2: ${l2}. Concatenación:`);
console.log(concatenacion(l1, l2));
