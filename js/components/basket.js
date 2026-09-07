const basketBtn = document.querySelector('.header__user-btn');
const basketEl = document.querySelector('.basket');
const basketCount = document.querySelector('.header__user-count');
const basketEmptyBlock = document.querySelector('.basket__empty-block');
const basketList = document.querySelector('.basket__list');
const basketLink = document.querySelector('.basket__link');

class BasketItem {
  constructor(name, newPrice, imageUrl) {
    if (name) {
      this.name = name;
    }

    if (newPrice) {
      this.newPrice = newPrice;
    }

    if (imageUrl) {
      this.imageUrl = imageUrl;
    }
  }

  getElement() {
    this.basketItem = document.createElement('li');
    this.basketItem.classList.add('basket__item');

    this.basketImgBlock = document.createElement('div');
    this.basketImgBlock.classList.add('basket__img');

    this.basketImgEl = document.createElement('img');
    this.basketImgEl.src = this.imageUrl;
    this.basketImgEl.width = 60;
    this.basketImgEl.height = 60;
    this.basketImgEl.alt = 'Фотография товара';

    this.basketName = document.createElement('span');
    this.basketName.classList.add('basket__name');
    this.basketName.textContent = this.name;

    this.basketPrice = document.createElement('span');
    this.basketPrice.classList.add('basket__price');
    this.basketPrice.textContent = `${this.newPrice} руб`;

    this.basketDeleteBtn = document.createElement('button');
    this.basketDeleteBtn.classList.add('basket__close');
    this.basketDeleteBtn.innerHTML = `
      <svg class="main-menu__icon" width="24" height="24" aria-hidden="true">
        <use xlink:href="images/sprite.svg#icon-close"></use>
      </svg>
    `;

    this.basketDeleteBtn.addEventListener('click', () => {
      const basketElements = basketList.querySelectorAll('.basket__item');
      this.basketItem.remove();

      let count = Number(basketCount.innerHTML);

      count--;

      basketCount.textContent = count;

      if (basketElements.length === 1) {
        basketEmptyBlock.style.display = 'block';
        basketLink.style.display = 'none';
      }
    });

    this.basketImgBlock.append(this.basketImgEl);
    this.basketItem.append(this.basketImgBlock, this.basketName, this.basketPrice, this.basketDeleteBtn);

    return this.basketItem;
  }
}

export { basketBtn, basketEl, basketCount, basketEmptyBlock, basketList, basketLink, BasketItem };
