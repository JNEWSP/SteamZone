// -------- Scroll suave --------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// -------- Formulário --------
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Mensagem enviada! Entraremos em contato em breve.");
    form.reset();
  });
}

// -------- Botões animados --------
document.querySelectorAll('.btn-custom').forEach(btn => {
  btn.addEventListener('mouseenter', () => btn.style.transform = 'scale(1.05)');
  btn.addEventListener('mouseleave', () => btn.style.transform = 'scale(1)');
});

// -------- Contador de visitas --------
let visitas = localStorage.getItem("visitasSteamZone");
visitas = visitas ? parseInt(visitas) + 1 : 1;
localStorage.setItem("visitasSteamZone", visitas);
console.log(`Visitas à SteamZone: ${visitas}`);

// -------- Animação de aparecer --------
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll("#about-us, #programs, #journey").forEach(sec => {
  sec.style.opacity = "0";
  sec.style.transform = "translateY(30px)";
  sec.style.transition = "all .6s ease";
  observer.observe(sec);
});
// Aplica automaticamente o fundo blur baseado na imagem principal
document.querySelectorAll(".carousel-item").forEach(item => {
    const img = item.querySelector("img");
    item.style.backgroundImage = `url('${img.src}')`;
});
