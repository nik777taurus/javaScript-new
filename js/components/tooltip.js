export default function initProductTooltips(container) {
  container.querySelectorAll('.product-card__tooltip').forEach(tooltip => {
    const button = tooltip.querySelector('.tooltip__btn');
    const content = tooltip.querySelector('.tooltip__content');

    tippy(button, {
      content: content.innerHTML,
      allowHTML: true,
      theme: 'product-availability',
      arrow: false,
    });
  });
}
