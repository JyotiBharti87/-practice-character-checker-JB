# -practice-character-checker-JB
Create a small program that prompts the user for a word or phrase and then allows them to query specific positions within that string.

const readline = require ('readline-sync');

let userName = readline.question("Jyoti Bharti");
let firstName = readline.question(userName[0]);
let lastName = readline.question(userName[5]);
let userInitials = "This Practice was created by " + firstName +"."+ lastName+".";
console.log(userInitials);
