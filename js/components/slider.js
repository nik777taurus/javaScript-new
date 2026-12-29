import Card from "./Card.js";

const dayProductsList = document.querySelector(".day-products__list");

async function createSliderCards() {
  const responce = await fetch("./data/data.json");
  const data = await responce.json();

  const cards = [];

  dayProductsList.innerHTML = "";

  data
    .filter((el) => el.goodsOfDay === true)
    .forEach((el) => {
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
    dayProductsList.append(card.getElement());
  });
}

function initSlider() {
  const slider = new Swiper(".swiper", {
    navigation: {
      nextEl: ".day-products__navigation-btn--next",
      prevEl: ".day-products__navigation-btn--prev",
    },
    spaceBetween: 40,
    slidesPerView: 4,
  });
}

export { createSliderCards, dayProductsList, initSlider };
