const skills = document.querySelector(".skills");
const spans = document.querySelectorAll(".prog span");
const stats = document.querySelector(".stats");
const nums = document.querySelectorAll(".box .num");

let started = false;

window.onscroll = function () {
  if (this.scrollY >= skills.offsetTop - 100) {
    spans.forEach((span) => {
      span.style.width = span.dataset.progress;
    });
  }

  if (window.scrollY >= stats.offsetTop - 100) {
    if (!started) {
      nums.forEach((num) => startCount(num));
    }

    started = true;
  }
};

function startCount(el) {
  let goal = el.dataset.goal;
  let count = setInterval(() => {
    el.textContent++;

    if (el.textContent === goal) {
      clearInterval(count);
    }
  }, 2000 / goal);
}

let countDate = new Date("Dec 31, 2025 23:59:59").getTime();

let counter = setInterval(() => {
  let dateNow = new Date().getTime();

  let dateDiff = countDate - dateNow;

  let days = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
  let hours = Math.floor((dateDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((dateDiff % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((dateDiff % (1000 * 60)) / 1000);

  document.querySelector(".days").innerHTML = days;
  document.querySelector(".hours").innerHTML = hours;
  document.querySelector(".minutes").innerHTML =
    minutes < 10 ? `0${minutes}` : minutes;
  document.querySelector(".seconds").innerHTML =
    seconds < 10 ? `0${seconds}` : seconds;

  if (dateDiff === 0) {
    clearInterval(counter);
  }
}, 1000);
