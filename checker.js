const readline = require ('readline-sync');

let userName = readline.question("Enter your Name!");
let firstName = userName[0];
let lastName = userName[5];
let userInitials = "This Practice was created by " + firstName +"."+ lastName+".";
console.log(userInitials);