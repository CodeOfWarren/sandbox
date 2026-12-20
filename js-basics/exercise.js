
//Ex 2
// const jsName = prompt("What's the official name of Javascript?", 'type here');

// if (jsName.trim().toLowerCase() == 'ecmascript') { // accepts space and big or small letter
//     alert('Right');
// } else {
//     alert("You don't know? ECMAScript!");
// }


//Ex 2

//     const nSign = prompt('Type a number');
//     // alert(typeof(Number(nSign)));

// if (typeof(Number(nSign)) == 'number') { //check if it's a number
//     if (Number(nSign) > 0) {
//         alert('yes 1 up ');
//     } else if (Number(nSign) < 0) {
//         alert (' its a -1');
//     } else  if (Number(nSign) == 0) {
//         alert ('its zero');
//     }


// } 

//EX 3

// let result;
// const a = 0, b = 1;

// result = (a + b < 4) ? 'Bellow' : 'Over';
// alert(result);

//EX 4
// let message;
// const login = prompt('login now enter', 'type here');
// message = (login == 'Employee') ? 'Hello' :
//             (login == 'Director') ? 'Greetings' :
//             (login == '') ? 'No Login' : '';
// alert(message)


//AND OR !NOT TASK//
//check the range

// const age = 24;

// if (age >= 14 && age <= 90)  {
//     alert('inclusively');
// } else {
//     alert('not inc');
// }

// //check the rage out side

// if (!(age >= 14 && age <= 90)) {
//     alert('not inc2');
// } else {
//     alert('inc');
// }
//(age < 14 || age > 90) // same result


//CHECK LOGIN

const login = prompt('Who are you?','enter login details');

const result = (login.trim() == "") ? 'Cancelled' :
               (login.trim() == 'Admin') ? showPassword() : "I don't know you";

function showPassword() {
    const pass = prompt('Enter Password',' pass');
    const message = (pass.trim() =='TheMaster') ? 'Welcome' : 
                    (pass.trim() == "") ? 'Cancelled': 'Wrong password';

    return message;
}
               
alert(result);



