// so firstly we have to make two arrays 
// 1- years
// 2- Months

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const Days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// now we have to select which elements in html needs javascript..
const giveaway = document.querySelector('.giveaway');
const deadline = document.querySelector('.deadline')
const items = document.querySelectorAll('.deadline-format h4')

// if i wanted to add the 10 days after the deadline i can use the + and adding how many more days you want..
let tempDate = new Date();
let tempYear = tempDate.getFullYear();
let tempMonth = tempDate.getMonth();
let tempDay = tempDate.getDate();

// now firstly add the date dynamically..
// const realDate = new Date(2025, 10, 18, 11, 30, 0);

// now if i want to add the some extra days to the days then..
const realDate = new Date(tempYear,tempMonth,tempDay + 10,11,30,0)

// console.log(realDate)
// now we have to add the dates objects one by one to the project..
const year = realDate.getFullYear();
const hours = realDate.getHours();
const minutes = realDate.getMinutes();
// we cannot access month name directly from the javascript so we need array of month and weeks
let month = realDate.getMonth();
month = months[month]
// so through this way we can get the months in an order using the months array in action
// now lets add the date ..
const date = realDate.getDate();

// now we need to add the actual day ..
const day = Days[realDate.getDay()]


// now we had to add to the deadline format h4...
giveaway.textContent = `GiveAway ends on ${day}, ${date} ${month} ${year}  ${hours}:${minutes}am`;


// now move to remaining hours minutes seconds milliseconds countdown etc..


// firstly make sure that the following methods are take a part in it..
// 1- 1s = 1000ms
// 2- 1min = 60sec
// 3- 1hour = 60min
// 4- 1day = 24 hours

// so we need to add the function named as settime to the real date and subtract from the future date..
const dateagain = realDate.getTime();
// console.log(dateagain)

// now make a function..
function date1() {
  const again = new Date().getTime()
  // console.log(again)
  // in order to find the remaining time from the current date and the new date so we should need to subtract them..
  const t = dateagain - again;
  // console.log(t)

  // now lets check how many milli-seconds are their in one day..
  const OneDay = 24 * 60 * 60 * 1000;
  // same as checking the milliseconds for the hours and minutes..
  const oneHour = 60 * 60 * 1000;
  const oneMinute = 60 * 1000;

  // now lets divide the t by the one day to check how many days are left from the futre days..
  const days = Math.floor(t / OneDay);
  
  // console.log(Math.floor(days))
  // as we can see we have remaining around 365 days because the current date is 13 november 2025..


  // now lets calculate the remaining hours from it..
  const hours = Math.floor((t % OneDay) / oneHour);
  // same as for the minutes ..
  const minutes = Math.floor((t % oneHour) / oneMinute);
  // same as for the seconds..
  const seconds = Math.floor((t % oneMinute) / 1000);
  // so at this point we got all the values and just place it in array first and pass in html of items
  const array = [days, hours, minutes, seconds];

  // now lets change a logic when the value is less than 10 then add 0 infront of it..
  function zero(item)
  {
    if(item<10)
    {
      return (item= `0${item}`)
    }
    return item
  }
  // now using for each to iterate the items..
  items.forEach(function (item, index) {
    item.innerHTML = zero(array[index]);
  });

  // now if the time runs out then what happens..
  if(t<0)
  {
    clearInterval(a);
    deadline.innerHTML = `<h4 class=""expire>Sorry! this giveaway has been expired</h4>`
  }
}
// now we have to add the automatic time passing using setinterval method..
const a = setInterval(date1, 1000) 
date1();