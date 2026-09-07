export default class Card {
  constructor(id, name, newPrice, oldPrice, imageUrl, moscowNum, orenburgNum, spbNum, type, rating, goodsOfDay) {
    if (id) {
      this.id = id;
    }

    if (name) {
      this.name = name;
    }

    if (newPrice) {
      this.newPrice = newPrice;
    }

    if (oldPrice) {
      this.oldPrice = oldPrice;
    }

    if (imageUrl) {
      this.imageUrl = imageUrl;
    }

    if (moscowNum) {
      this.moscowNum = moscowNum;
    }

    if (orenburgNum) {
      this.orenburgNum = orenburgNum;
    }

    if (spbNum) {
      this.spbNum = spbNum;
    }

    if (type) {
      this.type = type;
    }

    if (rating) {
      this.rating = rating;
    }

    if (goodsOfDay) {
      this.goodsOfDay = goodsOfDay;
    }
  }

  getElement() {
    this.cardItem = document.createElement('li');
    this.cardItem.classList.add('catalog__item');

    this.cardEl = document.createElement('div');
    this.cardEl.classList.add('product-card');

    this.cardVisual = document.createElement('div');
    this.cardVisual.classList.add('product-card__visual');

    this.cardImg = document.createElement('img');
    this.cardImg.classList.add('product-card__img');
    this.cardImg.src = this.imageUrl;
    this.cardImg.width = 290;
    this.cardImg.height = 436;
    this.cardImg.alt = 'Изображение товара';

    this.cardMore = document.createElement('div');
    this.cardMore.classList.add('product-card__more');

    this.cardBasketBtn = document.createElement('button');
    this.cardBasketBtn.classList.add('product-card__link', 'btn', 'btn--icon');
    this.cardBasketBtn.id = this.id;
    this.cardBasketBtn.type = 'button';
    this.cardBasketBtn.innerHTML = `
      <svg width="24" height="24" aria-hidden="true">
        <use xlink:href="images/sprite.svg#icon-basket"></use>
      </svg>
    `;

    this.cardBasketText = document.createElement('span');
    this.cardBasketText.classList.add('btn__text');
    this.cardBasketText.textContent = 'В корзину';

    this.cardDetailsLink = document.createElement('a');
    this.cardDetailsLink.classList.add('product-card__link', 'btn', 'btn--secondary');

    this.cardDetailsLText = document.createElement('span');
    this.cardDetailsLText.textContent = 'Подробнее';

    this.cardInfo = document.createElement('div');
    this.cardInfo.classList.add('product-card__info');

    this.cardInfoTitle = document.createElement('h2');
    this.cardInfoTitle.classList.add('product-card__title');
    this.cardInfoTitle.textContent = this.name;

    this.cardOldPrice = document.createElement('span');
    this.cardOldPrice.classList.add('product-card__old');

    this.cardOldPriceValue = document.createElement('span');
    this.cardOldPriceValue.classList.add('product-card__old-number');
    this.cardOldPriceValue.textContent = this.oldPrice;

    this.cardOldPriceUnit = document.createElement('span');
    this.cardOldPriceUnit.classList.add('product-card__old-add');
    this.cardOldPriceUnit.textContent = '₽';

    this.cardNewPrice = document.createElement('span');
    this.cardNewPrice.classList.add('product-card__price');

    this.cardNewPriceValue = document.createElement('span');
    this.cardNewPriceValue.classList.add('product-card__price-number');
    this.cardNewPriceValue.textContent = this.newPrice;

    this.cardNewPriceUnit = document.createElement('span');
    this.cardNewPriceUnit.classList.add('product-card__price-add');
    this.cardNewPriceUnit.textContent = '₽';

    this.cardTooltip = document.createElement('div');
    this.cardTooltip.classList.add('product-card__tooltip', 'tooltip');

    this.cardTooltipBtn = document.createElement('button');
    this.cardTooltipBtn.classList.add('tooltip__btn');
    this.cardTooltipBtn.ariaLabel = 'Показать подсказку';
    this.cardTooltipBtn.innerHTML = `
      <svg class="tooltip__icon" width="5" height="10" aria-hidden="true">
        <use xlink:href="images/sprite.svg#icon-i"></use>
      </svg>
    `;

    this.cardTooltipContent = document.createElement('div');
    this.cardTooltipContent.classList.add('tooltip__content');

    this.cardTooltipTitle = document.createElement('span');
    this.cardTooltipTitle.classList.add('tooltip__text');
    this.cardTooltipTitle.textContent = 'Наличие товара по городам:';

    this.cardTooltipList = document.createElement('ul');
    this.cardTooltipList.classList.add('tooltip__list');

    const availability = [
      {
        city: 'Москва',
        num: this.moscowNum,
      },
      {
        city: 'Оренбург',
        num: this.orenburgNum,
      },
      {
        city: 'Санкт-Петербург',
        num: this.spbNum,
      },
    ];

    function getCardTooltipItemEl(city, num) {
      const cardTooltipItem = document.createElement('li');
      cardTooltipItem.classList.add('tooltip__item');

      const cardTooltipCity = document.createElement('span');
      cardTooltipCity.classList.add('tooltip__text');
      cardTooltipCity.textContent = `${city}: `;

      const cardTooltipNum = document.createElement('span');
      cardTooltipNum.classList.add('tooltip__count');

      if (num === undefined) {
        cardTooltipNum.textContent = '0';
      } else {
        cardTooltipNum.textContent = num;
      }

      cardTooltipCity.append(cardTooltipNum);
      cardTooltipItem.append(cardTooltipCity);

      return cardTooltipItem;
    }

    availability.forEach(el => {
      const cardTooltipItem = getCardTooltipItemEl(el.city, el.num);

      this.cardTooltipList.append(cardTooltipItem);
    });

    this.cardTooltipContent.append(this.cardTooltipTitle, this.cardTooltipList);
    this.cardTooltip.append(this.cardTooltipBtn, this.cardTooltipContent);
    this.cardOldPrice.append(this.cardOldPriceValue, this.cardOldPriceUnit);
    this.cardNewPrice.append(this.cardNewPriceValue, this.cardNewPriceUnit);
    this.cardInfo.append(this.cardInfoTitle, this.cardOldPrice, this.cardNewPrice, this.cardTooltip);
    this.cardBasketBtn.prepend(this.cardBasketText);
    this.cardDetailsLink.append(this.cardDetailsLText);
    this.cardMore.append(this.cardBasketBtn, this.cardDetailsLink);
    this.cardVisual.append(this.cardImg, this.cardMore);
    this.cardEl.append(this.cardVisual, this.cardInfo);
    this.cardItem.append(this.cardEl);

    return this.cardItem;
  }
}
