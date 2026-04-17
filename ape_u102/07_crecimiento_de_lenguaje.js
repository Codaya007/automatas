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


function analizarCrecimiento(L){
  for (let i = 1; i <= 5; i++){
    resultado = kleeneStar(L, i);

    console.log(`Iteración: ${i}`);
    console.log(`Cantidad: ${resultado.length}`);
  }
}


// Ejemplo 
analizarCrecimiento("abb");
