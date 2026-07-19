const stars = document.querySelectorAll('.star');
const ratingLabel = document.getElementById('rating-label');
const submitBtn = document.getElementById('submit-btn');
const feedback = document.getElementById('feedback');
const commentInput = document.getElementById('comment');

const LABELS = { 1: 'Muito ruim', 2: 'Ruim', 3: 'Regular', 4: 'Bom', 5: 'Excelente!' };

let selectedRating = 0;

function highlightStars(value, className) {
  stars.forEach(star => {
    star.classList.toggle(className, Number(star.dataset.value) <= value);
  });
}

stars.forEach(star => {
  star.addEventListener('mouseenter', () => highlightStars(Number(star.dataset.value), 'hovered'));
  star.addEventListener('mouseleave', () => highlightStars(0, 'hovered'));
  star.addEventListener('click', () => {
    selectedRating = Number(star.dataset.value);
    highlightStars(selectedRating, 'selected');
    ratingLabel.textContent = LABELS[selectedRating];
  });
});

submitBtn.addEventListener('click', () => {
  if (selectedRating === 0) {
    feedback.textContent = 'Selecione uma nota antes de enviar.';
    feedback.style.color = '#e74c3c';
    return;
  }
  feedback.textContent = `✅ Obrigado pela avaliação de ${selectedRating} estrela${selectedRating > 1 ? 's' : ''}!`;
  feedback.style.color = '#27ae60';
  commentInput.value = '';
});
