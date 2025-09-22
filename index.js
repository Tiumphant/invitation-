const swiper = new Swiper(".swiper-container", {
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

const fontFamilySelect = document.getElementById("font-family");
const fontSizeInput = document.getElementById("font-size");
const fontColorInput = document.getElementById("font-color");
const addTextBtn = document.getElementById("add-text-btn");

let activeText = null;

function makeDraggable(el) {
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;
  let currentX = 0;
  let currentY = 0;

  el.addEventListener("mousedown", (e) => {
    if (el.contentEditable === "true") return;
    activeText = el;
    isDragging = true;

    const transform = el.style.transform.match(
      /translate\((-?\d+)px, (-?\d+)px\)/
    );
    currentX = transform ? parseInt(transform[1]) : 0;
    currentY = transform ? parseInt(transform[2]) : 0;

    offsetX = e.clientX - currentX;
    offsetY = e.clientY - currentY;

    el.style.cursor = "grabbing";
    document.addEventListener("mousemove", dragMove);
    document.addEventListener("mouseup", dragEnd);
  });

  function dragMove(e) {
    if (!isDragging) return;
    currentX = e.clientX - offsetX;
    currentY = e.clientY - offsetY;
    el.style.transform = `translate(${currentX}px, ${currentY}px)`;
  }

  function dragEnd() {
    isDragging = false;
    el.style.cursor = "grab";
    document.removeEventListener("mousemove", dragMove);
    document.removeEventListener("mouseup", dragEnd);
  }

  el.addEventListener("click", () => {
    document
      .querySelectorAll(".text-element")
      .forEach((t) => t.classList.remove("active"));
    el.classList.add("active");
    activeText = el;
  });
}

document.querySelectorAll(".text-element").forEach((el) => makeDraggable(el));

addTextBtn.addEventListener("click", () => {
  const activeSlide = document.querySelector(".swiper-slide-active");
  if (!activeSlide) return;

  const newText = document.createElement("div");
  newText.classList.add("text-element", "show");
  newText.contentEditable = "true";
  newText.innerHTML = "<p>New Text</p>";

  newText.style.fontFamily = fontFamilySelect.value;
  newText.style.fontSize = fontSizeInput.value + "px";
  newText.style.color = fontColorInput.value;
  newText.style.position = "absolute";
  newText.style.top = "50%";
  newText.style.left = "50%";
  newText.style.transform = "translate(-50%, -50%)";
  newText.style.cursor = "grab";

  activeSlide.appendChild(newText);
  activeText = newText;

  makeDraggable(newText);
});

fontFamilySelect.addEventListener("change", () => {
  if (activeText) activeText.style.fontFamily = fontFamilySelect.value;
});

fontSizeInput.addEventListener("input", () => {
  if (activeText) activeText.style.fontSize = fontSizeInput.value + "px";
});

fontColorInput.addEventListener("input", () => {
  if (activeText) activeText.style.color = fontColorInput.value;
});
