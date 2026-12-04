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


