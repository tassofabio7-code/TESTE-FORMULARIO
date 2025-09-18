/* ================= CARROSSEL DE DEPOIMENTOS ================= */
const testimonialWrapper = document.querySelector('.testimonial-wrapper');

let isDown = false;
let startX;
let scrollLeft;

testimonialWrapper.addEventListener('mousedown', (e) => {
  isDown = true;
  testimonialWrapper.classList.add('active');
  startX = e.pageX - testimonialWrapper.offsetLeft;
  scrollLeft = testimonialWrapper.scrollLeft;
});
testimonialWrapper.addEventListener('mouseleave', () => {
  isDown = false;
  testimonialWrapper.classList.remove('active');
});
testimonialWrapper.addEventListener('mouseup', () => {
  isDown = false;
  testimonialWrapper.classList.remove('active');
});
testimonialWrapper.addEventListener('mousemove', (e) => {
  if(!isDown) return;
  e.preventDefault();
  const x = e.pageX - testimonialWrapper.offsetLeft;
  const walk = (x - startX) * 2;
  testimonialWrapper.scrollLeft = scrollLeft - walk;
});

/* ================= FORMULÁRIO GOOGLE SHEETS COM CHECK ANIMADO ================= */
const form = document.getElementById('contact-form');
const submitButton = form.querySelector('button');

// Cria o check animado
const check = document.createElement('span');
check.className = 'checkmark';
check.innerHTML = '&#10003;'; // ✓
check.style.marginLeft = '10px';
check.style.fontSize = '1.2rem';
check.style.opacity = '0';
check.style.transition = 'opacity 0.5s';
submitButton.appendChild(check);

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const originalButtonText = submitButton.textContent.replace('✓','').trim();
  submitButton.textContent = "Enviando...";
  submitButton.disabled = true;
  check.style.opacity = '0';

  const data = {
    nome: form.nome.value,
    cidade: form.cidade.value,
    email: form.email.value,
    telefone: form.telefone.value,
    plano: form.plano.value
  };

try {
  const response = await fetch("https://script.google.com/macros/s/AKfycbwDsgYMiKEf7or5B6zXsA_JMr_xPBp0N92EOOvGdO7FysIQGUSe7wL3t8yWbqw7DX8R/exec", {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' }
  });

  const result = await response.json();

  if(result.result === "success") {
    alert("Formulário enviado com sucesso!");
    form.reset();
  } else {
    alert("Erro ao enviar: " + result.message);
  }
} catch(err) {
  console.error("Erro:", err);
  alert("Erro ao enviar o formulário. Tente novamente.");
}

  setTimeout(() => {
    submitButton.textContent = originalButtonText;
    submitButton.disabled = false;
    check.style.opacity = '0';
  }, 3000);
});
 