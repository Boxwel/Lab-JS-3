function Reproductor() {
  this.estado = "detenido";

  this.play = function() {
    if (this.estado === "detenido" || this.estado === "pausado") {
      this.estado = "reproduciendo";
      console.log("Reproduciendo");
    } else {
      console.log("La musica esta en reproduccion");
    }
  };

  this.pausar = function() {
    if (this.estado === "reproduciendo") {
      this.estado = "pausado";
      console.log("Musica pausada");
    } else {
      console.log("No hay musica sonando");
    }
  };

  this.detener = function() {
    this.estado = "detenido";
    console.log("Musica detenida");
  };
}

let mp3 = new Reproductor();

mp3.play();
mp3.pausar();
mp3.play();
mp3.detener();
