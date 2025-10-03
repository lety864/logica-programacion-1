const num1=+prompt("ingrse un numero");
const num2=+prompt("ingrese otro numero");
const num3=+prompt("ingrese un ultimo numero");

let numerosArray=[num1,num2,num3];
let ordenados = [];

while (numerosArray.length > 0) {
  let mayor = numerosArray[0];
  let indexMayor = 0;

  for (let i = 1; i < numerosArray.length; i++) {
    if (numerosArray[i] > mayor) {
      mayor = numerosArray[i];
      indexMayor = i;
    }
  }
  ordenados.push(mayor);

  // quitamos el mayor del arreglo original
  numerosArray.splice(indexMayor, 1);
}

console.log("Ordenados de mayor a menor:", ordenados);
let menorMayor = ordenados.slice().reverse();

console.log("ordenados de menor a mayor:",menorMayor);



