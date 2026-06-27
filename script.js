let cart = 0;

const buttons = document.querySelectorAll('.add-btn');
const cartCount = document.getElementById('cart-count');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    cart++;

    cartCount.textContent = cart;

    button.innerHTML = 'Added ✓';

    button.style.background = 'green';

    setTimeout(() => {
      button.innerHTML = 'Add to Cart';

      button.style.background = '#0072ff';
    }, 1000);
  });
});

document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();

  alert('Thank you! We received your message.');

  e.target.reset();
});
