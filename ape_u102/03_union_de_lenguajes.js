function union(l1 = [], l2 = []){
  resultado = [...l1];

  for (let elemento of l2){
    if (!resultado.includes(elemento)){
      resultado.push(elemento);
    }
  }

  return resultado;
}


// Ejemplo
console.log(union(["ab", "ba"], ["bb", "aa"]));
