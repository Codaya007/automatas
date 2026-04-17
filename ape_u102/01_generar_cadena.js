function generarCadenas(alfabeto = [], max_len = 1) {
  // resultado comienza como una lista con un elemento vacío ""
  let resultado = [""];

  // PARA i DESDE 1 HASTA max_len
  for (let i = 1; i <= max_len; i++) {
    let nuevas = [];

    // PARA cada cadena EN resultado
    for (let cadena of resultado) {
      // PARA cada simbolo EN alfabeto
      for (let simbolo of alfabeto) {
        let nueva_cadena = cadena + simbolo;
        nuevas.push(nueva_cadena);
      }
    }

    // CONCATENAR resultado CON nuevas
    resultado = [...resultado, ...nuevas];
  }

  // # eliminar duplicados
  let final = [];

  for (let elemento of resultado) {
    if (!final.includes(elemento)) {
      final.push(elemento);
    }
  }

  return final;
}

// Ejemplo:
console.log(generarCadenas(['a', 'b'], 2));
