const year = new Date().getFullYear();
const targetDateThisYear = new Date(year, 11, 24).getTime(); // December = month 11
const targetDateNextYear = new Date(year + 1, 11, 24).getTime();
const month = new Date().getMonth();

// countdown
let timer = setInterval(function () {
  const today = new Date().getTime();

  let diff;
  if (month > 11 || (month === 11 && new Date().getDate() > 24)) {
    // if today is after Dec 24 → use next year
    diff = targetDateNextYear - today;
  } else {
    diff = targetDateThisYear - today;
  }

  // math
  let days = Math.floor(diff / (1000 * 60 * 60 * 24));
  let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((diff % (1000 * 60)) / 1000);

  // display
  const daysEl = document.getElementById("days");
  const houersEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  daysEl.innerHTML = `
    <div class="numbers">${days}</div> <div>დღე</div>
  `
  houersEl.innerHTML = `
    <div class="numbers">${hours}</div> <div>საათი</div>
  `
  minutesEl.innerHTML = `
    <div class="numbers">${minutes}</div> <div>წუთი</div>
  `
  secondsEl.innerHTML = `
    <div class="numbers">${seconds}</div> <div>წამი</div>
  `

//   document.getElementById("timer").innerHTML =
//     "<div class=\"days\"> \
//       <div class=\"numbers\">" + days + "</div class="test">days</div> \
//     <div class=\"hours\"> \
//       <div class=\"numbers\">" + hours + "</div class="test">hours</div> \
//     <div class=\"minutes\"> \
//       <div class=\"numbers\">" + minutes + "</div class="test">minutes</div> \
//     <div class=\"seconds\"> \
//       <div class=\"numbers\">" + seconds + "</div class="test">seconds</div>";
}, 1000);
