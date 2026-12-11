const startbutton = document.getElementById("start");
const startmenu = document.getElementById("start-menu");
let opened = false;
startbutton.addEventListener("click", function () {
  startmenu.classList.remove("start-opened");
  startmenu.classList.remove("start-closed");
  void startmenu.offsetWidth;
  if (opened) {
    startmenu.classList.add("start-closed");
    opened = false;
  } else {
    startmenu.classList.add("start-opened");
    opened = true;
  }
});
function updateTime() {
  let timeReader = document.getElementById("time");
  let time = new Date();
  let hours = time.getHours() - 12;
  if (time.getHours() > 11) {
    if (time.getHours() > 12) {
      if (time.getMinutes() > 9) {
        timeReader.textContent = hours + ":" + time.getMinutes() + " PM";
      } else {
        timeReader.textContent = hours + ":0" + time.getMinutes() + " PM";
      }
    } else {
      if (time.getMinutes() > 9) {
        timeReader.textContent = "12:" + time.getMinutes() + " PM";
      } else {
        timeReader.textContent = "12:0" + time.getMinutes() + " PM";
      }
    }
  } else {
    if (time.getHours() == 0) {
      if (time.getMinutes() > 9) {
        timeReader.textContent = "12:" + time.getMinutes() + " AM";
      } else {
        timeReader.textContent = "12:0" + time.getMinutes() + " AM";
      }
    } else {
      if (time.getMinutes() > 9) {
        timeReader.textContent =
          time.getHours() + ":" + time.getMinutes() + " AM";
      } else {
        timeReader.textContent =
          time.getHours() + ":0" + time.getMinutes() + " AM";
      }
    }
  }
}
const clockTimeout = setInterval(updateTime, 1000);
// gets rid of that annoying privacy banner.
// it's shocking how little this is protected
const stinkyPrivacyBanner = document.querySelector(
  '[data-gg-privacy-banner-anchor="true"]'
);
if (stinkyPrivacyBanner) {
  stinkyPrivacyBanner.remove();
}
// unfortunately the open sandbox button is invincible...
// but at least the privacy banner isn't!
