function Carrito() {
  this.productos = [];
  this.total = 0;

  this.agregarProducto = function(nombre, precio) {
    this.productos.push({ nombre, precio });
    this.total += precio;
  };

  this.calcularDescuento = function() {
    if (this.total > 100) {
      let descuento = this.total * 0.10;
      console.log("Valor 10% de descuento: " + (this.total - descuento));
    } else if (this.total > 50 && this.total <= 100) {
      let descuento = this.total * 0.05;
      console.log("Valor 5% de descuento: " + (this.total - descuento));
    } else {
      console.log("Total sin descuento: " + this.total);
    }
  };
}

let carrito = new Carrito();

carrito.agregarProducto("Computador", 25);
carrito.agregarProducto("Play Station", 40);
carrito.agregarProducto("iPad", 60);

carrito.calcularDescuento(); 
