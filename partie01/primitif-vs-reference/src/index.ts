// Types primitifs vs types de référence en TypeScript

// ======================
// TYPES PRIMITIFS
// ======================
// Assignation par valeur - copie complète
let a: number = 5;
let b: number = a; // b reçoit une copie de la valeur de a
a = 10;
console.log("Primitifs:");
console.log("a =", a); // 10
console.log("b =", b); // 5 (inchangé)

let str1: string = "hello";
let str2: string = str1;
str1 = "world";
console.log("str1 =", str1); // "world"
console.log("str2 =", str2); // "hello"

// ======================
// TYPES DE RÉFÉRENCE
// ======================
// Assignation par référence - partage du même objet
let obj1 = { x: 5, y: 10 };
let obj2 = obj1; // obj2 pointe vers le même objet que obj1
obj1.x = 20;
console.log("\nRéférences:");
console.log("obj1 =", obj1); // { x: 20, y: 10 }
console.log("obj2 =", obj2); // { x: 20, y: 10 } (même objet!)

// Avec des tableaux
let arr1: number[] = [1, 2, 3];
let arr2: number[] = arr1;
arr1.push(4);
console.log("arr1 =", arr1); // [1, 2, 3, 4]
console.log("arr2 =", arr2); // [1, 2, 3, 4] (même tableau!)

// ======================
// FONCTIONS ET RÉFÉRENCES
// ======================
function modifyPrimitive(value: number): void {
  value = 999;
  console.log("Dans fonction:", value); // 999
}

function modifyObject(obj: { count: number }): void {
  obj.count = 999;
  console.log("Dans fonction:", obj); // { count: 999 }
}

let num = 42;
let object = { count: 42 };

console.log("\nAvant fonction:");
console.log("num =", num); // 42
console.log("object =", object); // { count: 42 }

modifyPrimitive(num);
modifyObject(object);

console.log("\nAprès fonction:");
console.log("num =", num); // 42 (inchangé)
console.log("object =", object); // { count: 999 } (modifié!)

// ======================
// COMPARAISONS
// ======================
// Primitifs : comparaison par valeur
console.log("\nComparaisons primitifs:");
console.log(5 === 5); // true
console.log("abc" === "abc"); // true

// Objets : comparaison par référence
console.log("\nComparaisons objets:");

const obj1Ref: { id: number } = { id: 1 };
const obj2Ref: { id: number } = { id: 1 };
console.log(obj1Ref === obj2Ref); // false (objets différents) // Cette comparaison est toujours false car les objets sont différents
const array1 = [1, 2];
const array2 = [1, 2];
console.log(array1 === array2); // false (tableaux différents)

let ref1 = { id: 1 };
let ref2 = ref1;
let ref3 = { id: 1 };
console.log(ref1 === ref2); // true (même référence)
console.log(ref1 === ref3); // false (références différentes)

// ======================
// TYPES TYPESCRIPT
// ======================
// Type literal pour primitifs
type Status = "active" | "inactive";
let status1: Status = "active";
let status2: Status = status1; // Copie de valeur
status1 = "inactive";
console.log("\nTypes literal:");
console.log("status1 =", status1); // "inactive"
console.log("status2 =", status2); // "active"

// Interface pour objets
interface User {
  id: number;
  name: string;
}

let user1: User = { id: 1, name: "Alice" };
let user2: User = user1; // Référence partagée
user1.name = "Bob";
console.log("\nInterfaces:");
console.log("user1 =", user1); // { id: 1, name: "Bob" }
console.log("user2 =", user2); // { id: 1, name: "Bob" }
