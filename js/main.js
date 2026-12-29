import {
  burgerOpenBtn,
  burgerCloseBtn,
  burgerMenu,
} from "./components/burger.js";
import { locationBtn, locationName, cityBtns } from "./components/location.js";
import Card from "./components/Card.js";
import {
  catalogFormCheckboxInputs,
  catalogFormRadioInputs,
  catalogFormResetBtn,
  catalogSortSelect,
} from "./components/catalog-form.js";
import {
  basketBtn,
  basketEl,
  basketCount,
  basketEmptyBlock,
  basketList,
  basketLink,
  BasketItem,
} from "./components/basket.js";
import accBtns from "./components/accordeon.js";
import {
  createSliderCards,
  dayProductsList,
  initSlider,
} from "./components/slider.js";
import {
  initValidation,
  form,
  handleFormSubmit,
} from "./components/request-form.js";
import { pagesList, getPageBtnEl } from "./components/pagination.js";
import initProductTooltips from "./components/tooltip.js";

window.addEventListener("DOMContentLoaded", async () => {
  // Бургерное меню каталога сайта
  burgerOpenBtn.addEventListener("click", () => {
    burgerMenu.classList.add("main-menu--active");
  });

  burgerCloseBtn.addEventListener("click", () => {
    burgerMenu.classList.remove("main-menu--active");
  });

  // Меню выбора города
  locationBtn.addEventListener("click", () => {
    locationBtn.classList.toggle("location__city--active");
  });

  cityBtns.forEach((button) => {
    button.addEventListener("click", () => {
      locationName.textContent = button.textContent;
      locationBtn.classList.remove("location__city--active");
    });
  });

  // Отрисовка карточек товаров с помощью JavaScript
  const responce = await fetch("./data/data.json");
  const data = await responce.json();
  const catalogCardList = document.querySelector(".catalog__list");
  let sortedCards = [...data];

  async function renderCards(arr) {
    const cards = [];

    catalogCardList.innerHTML = "";

    arr.forEach((el) => {
      cards.push(
        new Card(
          el.id,
          el.name,
          el.price.new,
          el.price.old,
          el.image,
          el.availability.moscow,
          el.availability.orenburg,
          el.availability.saintPetersburg,
          el.type,
          el.rating,
          el.goodsOfDay,
        ),
      );
    });

    cards.forEach((card) => {
      catalogCardList.append(card.getElement());
    });
  }

  // Количество товаров в соответствующей категории рядом с каждым фильтром
  async function renderTypeNums() {
    const responce = await fetch("./data/data.json");
    const data = await responce.json();

    catalogFormCheckboxInputs.forEach((item) => {
      const value = item.querySelector("input").value;
      const countEl = item.querySelector(".custom-checkbox__count");
      const typedArr = data.filter((el) =>
        el.type.some((type) => type === value),
      );

      countEl.textContent = typedArr.length;
    });
  }

  await renderTypeNums();

  // Фильтрация товаров
  async function filterCards() {
    const responce = await fetch("./data/data.json");
    const data = await responce.json();
    const firstCheckBox = catalogFormCheckboxInputs[0].querySelector("input");
    const inStockRadio = catalogFormRadioInputs[0].querySelector("input");
    let typedArr = [];

    if (firstCheckBox.checked) {
      typedArr = data.filter((el) =>
        el.type.some((type) => type === firstCheckBox.value),
      );
    } else {
      typedArr = data;
    }

    for (let i = 1; i < catalogFormCheckboxInputs.length; i++) {
      if (catalogFormCheckboxInputs[i].querySelector("input").checked) {
        typedArr = typedArr.filter((el) =>
          el.type.some(
            (type) =>
              type ===
              catalogFormCheckboxInputs[i].querySelector("input").value,
          ),
        );
      }
    }

    if (inStockRadio.checked) {
      typedArr = typedArr.filter(
        (el) =>
          el.availability.moscow != 0 ||
          el.availability.orenburg != 0 ||
          el.availability.saintPetersburg != 0,
      );
    }

    sortedCards = [...typedArr];

    await checkSort([...typedArr]);

    initBasketTools(catalogCardList);

    initProductTooltips(catalogCardList);
  }

  catalogFormCheckboxInputs.forEach((item) => {
    const checkbox = item.querySelector("input");

    checkbox.addEventListener("change", async () => {
      await filterCards();
    });
  });

  catalogFormRadioInputs.forEach((item) => {
    const radio = item.querySelector("input");

    radio.addEventListener("change", async () => {
      await filterCards();
    });
  });

  catalogFormResetBtn.addEventListener("click", async () => {
    await filterCards();
  });

  // Сортировка товаров
  catalogSortSelect.querySelector('option[value="rating-max"]').selected = true;

  sortedCards.sort((a, b) => b.rating - a.rating);

  await initPagination(sortedCards);

  async function checkSort(arr) {
    let selectedOption = null;
    catalogSortSelect.querySelectorAll("option").forEach((el) => {
      if (el.selected === true) {
        selectedOption = el.value;
      }
    });

    if (selectedOption === "price-min") {
      arr.sort((a, b) => a.price.new - b.price.new);
      await initPagination(arr);
    }

    if (selectedOption === "price-max") {
      arr.sort((a, b) => b.price.new - a.price.new);
      await initPagination(arr);
    }

    if (selectedOption === "rating-max") {
      arr.sort((a, b) => b.rating - a.rating);
      await initPagination(arr);
    }
  }

  catalogSortSelect.addEventListener("change", async (event) => {
    if (event.target.value === "price-min") {
      sortedCards.sort((a, b) => a.price.new - b.price.new);
      await initPagination(sortedCards);
    }

    if (event.target.value === "price-max") {
      sortedCards.sort((a, b) => b.price.new - a.price.new);
      await initPagination(sortedCards);
    }

    if (event.target.value === "rating-max") {
      sortedCards.sort((a, b) => b.rating - a.rating);
      await initPagination(sortedCards);
    }

    initBasketTools(catalogCardList);

    initProductTooltips(catalogCardList);
  });

  // Аккордеон
  accBtns.forEach((button) => {
    button.addEventListener("click", (event) => {
      const filterBtns = Array.from(accBtns).filter(
        (button) => button !== event.currentTarget,
      );

      filterBtns.forEach((button) => {
        if (button.classList.contains("accordion__btn--active")) {
          button.classList.remove("accordion__btn--active");
        }
      });

      button.classList.toggle("accordion__btn--active");
    });
  });

  // Слайдер
  await createSliderCards();

  const dayProductsItems = dayProductsList.querySelectorAll(".catalog__item");

  dayProductsItems.forEach((item) => {
    item.classList.remove("catalog__item");
    item.classList.add("day-products__item", "swiper-slide");

    item.querySelector(".product-card").classList.add("product-card--small");

    item.querySelector(".product-card__img").setAttribute("height", "344");
  });

  initBasketTools(dayProductsList);

  initProductTooltips(dayProductsList);

  initSlider();

  // Добавление/удаление товаров в корзине
  basketBtn.addEventListener("click", () => {
    basketEl.classList.toggle("basket--active");
  });

  basketLink.style.display = "none";

  function initBasketTools(container) {
    const addBasketBtns = container.querySelectorAll(".btn--icon");

    addBasketBtns.forEach((button) => {
      button.addEventListener("click", () => {
        let count = Number(basketCount.innerHTML);

        count++;

        basketCount.textContent = count;

        basketEmptyBlock.style.display = "none";

        basketLink.style.display = "flex";

        const dataEl = data.find((el) => el.id == button.id);

        const basketEl = new BasketItem(
          dataEl.name,
          dataEl.price.new,
          dataEl.image,
        );

        basketList.append(basketEl.getElement());
      });
    });
  }

  initBasketTools(catalogCardList);

  // Валидация формы
  initValidation();

  // Отправка формы
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    await handleFormSubmit();
  });

  // Пагинация
  async function initPagination(arr) {
    const pagesNum = Math.ceil(arr.length / 6);
    let pageCards = arr.slice(0, 6);

    await renderCards(pageCards);

    pagesList.innerHTML = "";

    for (let i = 0; i < pagesNum; i++) {
      pagesList.append(getPageBtnEl(i));
    }

    const pagesBtns = document.querySelectorAll(".catalog__pagination-link");

    pagesBtns[0].disabled = true;

    pagesBtns.forEach((button) => {
      button.addEventListener("click", async () => {
        const i = Number(button.innerHTML);

        pagesBtns.forEach((button) => (button.disabled = false));

        pageCards = arr.slice((i - 1) * 6, i * 6);

        await renderCards(pageCards);

        button.disabled = true;

        initBasketTools(catalogCardList);

        initProductTooltips(catalogCardList);
      });
    });
  }

  // Всплывающие подсказки
  initProductTooltips(catalogCardList);
});
