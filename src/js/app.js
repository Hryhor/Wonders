import * as flsFunctions from "./modules/functions.js";


flsFunctions.isWebp();

const searchBtn = document.querySelector(".header__search-btn");
const searchInput = document.querySelector(".header__search-input");
const searchContainer = document.querySelector(".header__search");

const changeVisibilitySearchInput = (btn, search) => {
    btn.addEventListener("click", function() {
        search.classList.toggle("active");

        if (search.classList.contains('active')) {
            search.focus();
          }
    });
}

changeVisibilitySearchInput(searchBtn, searchContainer);
