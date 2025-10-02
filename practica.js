class SuperHeroe {

constructor (nombre, identidad, superpoder) {

this.nombre = nombre;
this.superpoder = superpoder;
this. dentidad = identidad;
}

volar() {
console.log("Mi nombre es" , this.nombre, "y estoy volando")
}
}
let superman = new SuperHeroe( "Superman", "Clark Ken", ["Volar", "Fuerza"])

console.log(superman);
