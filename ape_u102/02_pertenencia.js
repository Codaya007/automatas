function pertenece(cadena = "", lenguaje = []){
  for (let elemento of lenguaje){
    if (elemento === cadena){
      console.log("Pertenece");
      return true;
    }
  }

  console.log("No pertenece");
  return false;
}

// Ejemplo
pertenece("abc", ["abb", "aba", "abc", "bba"])
