const form = document.querySelector('.questions__form');
let isValid = false;

function initValidation() {
  const validator = new JustValidate('.questions__form');

  validator.addField('#name', [
    {
      rule: 'required',
      errorMessage: 'Введите Ваше имя',
    },
    {
      rule: 'minLength',
      value: 3,
      errorMessage: 'Минимальная длина - 3 символа',
    },
    {
      rule: 'maxLength',
      value: 20,
      errorMessage: 'Максимальная длина - 20 символов',
    },
  ]);

  validator.addField('#email', [
    {
      rule: 'required',
      errorMessage: 'Введите Вашу почту',
    },
    {
      rule: 'email',
      errorMessage: 'Некорректный формат почтового адреса',
    },
  ]);

  validator.addField('#agree', [
    {
      rule: 'required',
      errorMessage: 'Согласие обязательно',
    },
  ]);

  validator.onSuccess(function () {
    isValid = true;
  });
}

function createModal(message) {
  if (document.querySelector('.message')) {
    document.querySelector('.message').remove();
  }

  const modalEl = document.createElement('div');
  modalEl.classList.add('message');

  const modalContent = document.createElement('div');
  modalContent.classList.add('message__content');
  modalContent.textContent = message;

  const modalCloseBtn = document.createElement('button');
  modalCloseBtn.classList.add('message__close');
  modalCloseBtn.innerHTML = `
    <svg class="main-menu__icon" width="24" height="24" aria-hidden="true">
      <use xlink:href="images/sprite.svg#icon-close"></use>
    </svg>
  `;

  modalCloseBtn.addEventListener('click', () => {
    modalEl.remove();

    form.querySelector('#name').value = '';
    form.querySelector('#email').value = '';
    form.querySelector('#agree').checked = false;

    isValid = false;
  });

  modalContent.append(modalCloseBtn);
  modalEl.append(modalContent);

  return modalEl;
}

async function handleFormSubmit() {
  const formData = new FormData(form);

  if (isValid) {
    await fetch(form.action, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      mode: 'cors',
      body: formData,
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Ответ сети не был получен');
        }
        return response.json();
      })
      .then(data => {
        document.body.append(createModal('Благодарим за обращение!'));
        console.log(`Успешный запрос: ${data}`);
      })
      .catch(error => {
        document.body.append(createModal('Не удалось отправить обращение'));
        console.error(`Ошибка: ${error}`);
      });
  }
}

export { initValidation, form, handleFormSubmit };
