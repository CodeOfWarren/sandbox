
//Ex 2
const jsName = prompt("What's the official name of Javascript?", 'type here');

if (jsName.trim().toLowerCase() == 'ecmascript') { // accepts space and big or small letter
    alert('Right');
} else {
    alert("You don't know? ECMAScript!");
}