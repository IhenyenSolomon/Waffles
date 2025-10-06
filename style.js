const toggleBtn = document.querySelector(".toggle_btn");
const toggleBtnIcon = document.querySelector(".toggle_btn i");
const dropDownMenu = document.querySelector(".dropdown-menu");
const mainContent = document.querySelector("body");
const menuLinks = document.querySelectorAll('.dropdown-menu a');


toggleBtn.addEventListener("click", (e) => {
  dropDownMenu.classList.toggle("active");
  e.stopPropagation();

  const isActive = dropDownMenu.classList.contains("active");
  if (isActive) {
    toggleBtnIcon.classList = "fa-solid fa-xmark";
  } else {
    toggleBtnIcon.classList = "fa-solid fa-bars";
  }
});

dropDownMenu.addEventListener('click', (e) => {
  e.stopPropagation()
})

mainContent.addEventListener("click", () => {
  if (dropDownMenu.classList.contains("active")) {
    dropDownMenu.classList.remove("active");
    toggleBtnIcon.className = "fa-solid fa-bars";
  }
});

console.log(menuLinks)

menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    dropDownMenu.classList.remove("active");
    toggleBtnIcon.className = "fa-solid fa-bars";

  })
  
});

// mainLinks.addEventListener('click')

