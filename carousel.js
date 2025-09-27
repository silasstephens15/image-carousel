const $frame = document.querySelector(".frame");
const $container = document.querySelector(".container");
let left = 0;

$frame.addEventListener("click", (e) => {
  switch (e.target.id) {
    case "left":
      if (left > -150) {
        left -= 50;
      }
      $container.style["left"] = `${left}vh`;
      break;
    case "right":
      if (left < 0) {
        left += 50;
      }
      $container.style["left"] = `${left}vh`;
      break;
  }
});
