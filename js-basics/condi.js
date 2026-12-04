
const parText = document.querySelector('.par');
console.log(parText.textContent);


//IF ELSE

let ShopingDone =  true,
    childAllwonce;

if (ShopingDone === true ) {
    childAllwonce = 10; 
} else {
    childAllwonce = 5;
}

console.log(childAllwonce)
parText.textContent = childAllwonce;


// const ans = confirm(`Is the shopping done?`);

// if (ans) {
//     parText.textContent = `yes it is done`;

// } else {
//     parText.textContent = `no it's not`;
// }


//IF ELSE IF

const weatherChoice = document.querySelector('select');
const para = document.querySelector('.weatherPara');

///trigger
// weatherChoice.addEventListener('change', chooseWeather);

function chooseWeather() {

    // if (weatherChoice.value=="sunny") {
    //     para.textContent = "It is sunny";
    // } else {
    //     para.textContent = "it is not";
    // }


    const wChoice = weatherChoice.value;
    console.log(wChoice);

    switch (wChoice) {
        case "sunny":
        para.textContent = "The Weather is Sunny";
        break;

        case "rainy":
        para.textContent = "The Weather is Rainy";
        break;

        default:
        para.textContent = "chose"; 


    }
}


//Ternary operator
// condition ? run this code : run this code instead

const html = document.querySelector("html");

function update(bgColor, textColor) {
    html.style.backgroundColor = bgColor;
    html.style.color = textColor;
}

weatherChoice.addEventListener("change", () =>
  weatherChoice.value === "rainy" 
    ? update("blue", "White") 
    : update("red", "white"),        
);


//exer1

let temperature = 28;

let temper = temperature > 30
    ? 'Hot'
    : 'Cold'

console.log(temper);

///exer2

const isONline = true;

let stat = isONline
    ? 'True'
    : 'False'

    console.log(stat)