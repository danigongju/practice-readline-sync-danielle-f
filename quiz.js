const input = require('readline-sync');

let nameGreeting = input.question("Please enter your name: ");

console.log(`Welcome ${nameGreeting}! Here is your quiz. Please answer the questions as follows.`);

let question1 = input.question("1.) Name a primitive data type: ");
let question2 = input.question("2.) The following is a string: '1522'. True or False: ");
let question3 = input.questionInt("3.) Look at the following; console.log('5' * 2); What should be printed: ");
let question4 = input.question("4.) Is the following a good example of a JS variable name, 1stvariable, ecplain answer: ");
let question5 = input.question("5.) Are the following the same value; false & Boolean('false'): ");

console.log(`Here are your respones to the quiz:
    1.) ${question1}
    2.) ${question2}
    3.) ${question3}
    4.) ${question4}
    5.) ${question5}`);