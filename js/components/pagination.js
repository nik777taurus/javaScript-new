const pagesList = document.querySelector('.catalog__pagination');

function getPageBtnEl(num) {
  const pagesItem = document.createElement('li');
  pagesItem.classList.add('catalog__pagination-item');

  const pagesBtn = document.createElement('button');
  pagesBtn.classList.add('catalog__pagination-link');
  pagesBtn.textContent = num + 1;

  pagesItem.append(pagesBtn);

  return pagesItem;
}

export { pagesList, getPageBtnEl };
