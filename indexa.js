const moda = require("./moda");
const modb = require("./modb");
const modc = require("./modc");
const modd = require("./modd");

console.log(moda.a);
console.log(modb.funa());
const obj = new modc.Person("Satish", "sat@yahoo.com");
console.log(JSON.stringify(obj));
const modaa = new modd.modd();
modaa.a();
modaa.b();
const b = new modaa.Books('Ramayan', 'Valmiki');
console.log(JSON.stringify(b));
const c = new modaa.Emp("Hamid", "hamid@yahoo.com");
console.log(JSON.stringify(c));
