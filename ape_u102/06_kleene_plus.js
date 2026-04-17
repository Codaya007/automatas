function kleeneStar(L, max_iter){
  resultado = [""];
  actual = [""];

  for (let i = 1; i <= max_iter; i++){
    nuevo = [];
    for (let x of actual){
      for (let y of L){
        cadena = x + y;
        nuevo.push(cadena);
      }
    }

    for (let elemento of nuevo){
      if (!resultado.includes(elemento)){
        resultado.push(elemento);
      }
    }

    actual = nuevo;
  }

  return resultado;
}


// Ejemplo uso
console.log(kleeneStar("a", 5));


function kleenePlus(L, max_iter = 1){
  ks = kleeneStar(L, max_iter);

  resultado = [];

  for (let elemento of ks){
    if (elemento !== ""){
      resultado.push(elemento);
    }
  }

  return resultado;
}


// Ejemplo 
console.log(kleenePlus("a", 5));
