const select = document.getElementById('month');
const labelMonth = document.querySelector('h1');
const noOfDays = document.querySelector('p');
const dayLIst = document.querySelector('ul')

// console.log('test');

select.addEventListener('change', () => {
    const choice = select.value; // select the value of the month


    createCalendar(choice);// create base on choice value
});

function createCalendar(month) {
     labelMonth.textContent = month;
     const year = 2026;
     const monthNumber = select.selectedIndex;//get  the equal index of the month

    console.log(monthNumber);
     const days = new Date(year, monthNumber, 0).getDate();// get the number of days of the month
     console.log(days);

     dayLIst.textContent = "";//clear list

     for (let i = 1 ; i <= days; i++) {
        const dayNo = document.createElement("li");//create the element li
        dayNo.textContent = i; // add inside li the no day
        dayLIst.appendChild(dayNo); //add the list item
     }
     
     
}


const selectColor = document.getElementById('themeColor');
const html = document.querySelector('html');

selectColor.addEventListener('change', () => {
    const colorCHoice = selectColor.value;
    html.style.backgroundColor = colorCHoice;
    html.style.color= 'white'

    // //switch
    // switch (colorCHoice) {
    //     case 'green':
    //         updateColor('green', 'white');
    //         break;
    //     case 'red' :
    //         updateColor('red', 'white');
    //         break;
    //     case 'yellow':
    //         updateColor('yellow', 'white');
    //         break;
        
    //         default:
    // }
});


function updateColor(bgColor, txtColor) {
    html.style.backgroundColor = bgColor;
    html.style.color = txtColor;
}


