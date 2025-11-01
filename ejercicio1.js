function Libro(titulo, autor) {
  this.titulo = titulo;
  this.autor = autor;
  this.prestado = false;

  this.prestar = function() {
    if (this.prestado === false) {
      this.prestado = true;
      console.log("Prestaste el libro " + this.titulo + " correctamente");
    } else {
      console.log("El libro " + this.titulo + " ya está en uso.");
    }
  }
}

let libro1 = new Libro("Papitas");
libro1.prestar();
libro1.prestar();