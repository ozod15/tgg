document.addEventListener('DOMContentLoaded', () => {
  console.log('ofono_boutique_ loaded');

  document.querySelectorAll('.link-card').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.link-title')?.innerText || 'link';
      console.log('Clicked:', title);
    });
  });
});
