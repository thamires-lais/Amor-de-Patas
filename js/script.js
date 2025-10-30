const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.querySelector('.menu');
if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}  

document.addEventListener('DOMContentLoaded', () => {
const main = document.querySelectorAll('main');
const navLinks = document.querySelectorAll('nav a');

function carregar(url) {
    fetch(url)
      .then(r => r.text())
      .then(html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');

        const sec = doc.querySelector('main > section') || doc.querySelector('section');
        main.innerHTML = sec ? sec.outerHTML : '<section><p>Conteúdo não encontrado.</p></section>';
        window.history.pushState({url}, '', url);
        window.scrollTo({ top: 0, behavior: 'smooth'});
      })
      .catch(() => {
        main.innerHTML = '<section><p>Erro ao carregar o conteúdo.</p></section>';
      });
    }
}

navLinks.forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const href = a.getAttribute('href');
        if (href) carregar(href);
    });
});

window.addEventListener('popstate', e =>{
  if (e.state?.url) carregar(e.state.url);
 });
});

carregarPagina("index.html");

document.addEventListener("submit", function (e) {
    e.preventDefault();

    const form = e.target;
    const nome = form.querySelector("#nome");
    const email = form.querySelector("#email");
    const telefone = form.querySelector("#telefone");
    const endereco = form.querySelector("#endereco");

    let erros = [];

    if (!nome.value.trim()) erros.push("Nome");
    if (!email.value.trim() || !email.value.includes("@")) erros.push("E-mail");
    if (!telefone.value.trim()) erros.push("Telefone");
    if (!endereco.value.trim()) erros.push("Endereço");

    if (erros.length > 0) {
        alert('Por favor, preencha corretamente: ${erros.join(", ")}.');
    } else {
        alert("Cadastro envidado com sucesso!");
        form.removeEventListener();
    }
});

