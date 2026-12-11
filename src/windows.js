function setupPanes() {
  const panes = document.querySelectorAll(".pane");
  let z = 1;
  panes.forEach((pane) => {
    const title = pane.querySelector(".titlebar");
    const corner = pane.querySelector(".corner");
    const close = pane.querySelector(".close");
    close.addEventListener("mousedown", () => {
      pane.classList.remove("opened");
      pane.classList.add("closed");
    });
    addEventListener("animationend", function () {
      if(pane.classList.contains(".closed")) {
        pane.remove();
      }
    });
    pane.addEventListener("mousedown", () => {
      ++z;
      pane.style.zIndex = z;
    });
    title.addEventListener("mousedown", (event) => {
      panes.forEach((p) => {
        p.classList.remove("dragging");
      });
      pane.classList.add("dragging");
      let l = pane.offsetLeft;
      let t = pane.offsetTop;
      let startX = event.pageX;
      let startY = event.pageY;
      const drag = (event) => {
        event.preventDefault();
        pane.style.left = l + (event.pageX - startX) + "px";
        pane.style.top = t + (event.pageY - startY) + "px";
      };
      const mouseup = () => {
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", mouseup);
      };
      document.addEventListener("mousemove", drag);
      document.addEventListener("mouseup", mouseup);
    });
    corner.addEventListener("mousedown", (event) => {
      let w = pane.clientWidth;
      let h = pane.clientHeight;
      let startX = event.pageX;
      let startY = event.pageY;
      const drag = (event) => {
        event.preventDefault();
        pane.style.width = w + (event.pageX - startX) + "px";
        pane.style.height = h + (event.pageY - startY) + "px";
      };
      const mouseup = () => {
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", mouseup);
      };
      document.addEventListener("mousemove", drag);
      document.addEventListener("mouseup", mouseup);
    });
  });
}
window.spawnWindow = function (title, content, posX, posY, sizeX, sizeY) {
  let p = document.createElement("div");
  p.classList.add("pane");
  p.style.position = "absolute";
  p.style.left = posX;
  p.style.top = posY;
  p.style.width = sizeX;
  p.style.height = sizeY;
  p.innerHTML =
    `
  <div class="titlebar"><b class="title">` +
    title +
    `</b><button class="close">X</button></div>
  <div class="content">` +
    content +
    `
  </div>
  <div class="corner"></div>
  `;
  document.body.appendChild(p);
  p.classList.add("opened");
  setupPanes();
};
