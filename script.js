// Array de projetos
const projetos = [
  {
    id: 1,
    title: "Portfólio Pessoal",
    description: "Portfólio profissional desenvolvido com HTML5, CSS3 e JavaScript puro.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "Aplicação Web",
    description: "Aplicação web responsiva com foco em experiência do usuário.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Git"],
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Sistema de Banco de Dados",
    description: "Sistema integrado com banco de dados SQL e interface web.",
    technologies: ["SQL", "JavaScript", "HTML5", "CSS3"],
    link: "#",
    github: "#"
  },
  {
    id: 4,
    title: "API REST",
    description: "API RESTful desenvolvida para gerenciamento de dados.",
    technologies: ["JavaScript", "SQL", "Git"],
    link: "#",
    github: "#"
  }
];

// Renderizar projetos dinamicamente
function renderizarProjetos() {
  const listaProjetos = document.getElementById('lista-projetos');
  listaProjetos.innerHTML = '';

  projetos.forEach((projeto, index) => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    
    const techHTML = projeto.technologies
      .map(tech => `<span class="tech-badge">${tech}</span>`)
      .join('');

    projectCard.innerHTML = `
      <h3>${projeto.title}</h3>
      <p>${projeto.description}</p>
      <div class="project-tech">
        ${techHTML}
      </div>
      <div class="project-links">
        ${projeto.link !== '#' ? `<a href="${projeto.link}" target="_blank">🔗 Visualizar</a>` : ''}
        ${projeto.github !== '#' ? `<a href="${projeto.github}" target="_blank">🐙 Código</a>` : ''}
      </div>
    `;

    listaProjetos.appendChild(projectCard);

    // Animar entrada dos projetos
    setTimeout(() => {
      projectCard.classList.add('show');
    }, index * 100);
  });
}

// Efeito typewriter no título
function efetoTypewriter() {
  const elemento = document.getElementById('typing');
  const texto = 'Desenvolvedor Web em Formação';
  let index = 0;

  elemento.textContent = '';

  const intervalo = setInterval(() => {
    if (index < texto.length) {
      elemento.textContent += texto[index];
      index++;
    } else {
      clearInterval(intervalo);
    }
  }, 50);
}

// Toggle tema claro/escuro
function toggleTema() {
  const html = document.documentElement;
  const btn = document.getElementById('toggleTema');
  
  if (html.classList.contains('light')) {
    html.classList.remove('light');
    btn.textContent = '🌙';
    localStorage.setItem('tema', 'dark');
  } else {
    html.classList.add('light');
    btn.textContent = '☀️';
    localStorage.setItem('tema', 'light');
  }
}

// Carregar tema salvo
function carregarTema() {
  const temaSalvo = localStorage.getItem('tema');
  const html = document.documentElement;
  const btn = document.getElementById('toggleTema');

  if (temaSalvo === 'light') {
    html.classList.add('light');
    btn.textContent = '☀️';
  } else {
    html.classList.remove('light');
    btn.textContent = '🌙';
  }
}

// Animar seções ao scroll
function animarSecoesScroll() {
  const secoes = document.querySelectorAll('.fade');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  secoes.forEach(secao => observer.observe(secao));
}

// Scroll suave para links internos
function scrollSuave() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const elemento = document.querySelector(href);
        if (elemento) {
          elemento.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

// Botão voltar ao topo
function botaoTopo() {
  const btnTopo = document.getElementById('topo');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btnTopo.style.opacity = '1';
      btnTopo.style.pointerEvents = 'auto';
    } else {
      btnTopo.style.opacity = '0';
      btnTopo.style.pointerEvents = 'none';
    }
  });

  btnTopo.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  btnTopo.style.opacity = '0';
  btnTopo.style.transition = 'opacity 0.3s';
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  carregarTema();
  efetoTypewriter();
  renderizarProjetos();
  animarSecoesScroll();
  scrollSuave();
  botaoTopo();

  // Event listener para toggle de tema
  document.getElementById('toggleTema').addEventListener('click', toggleTema);
});
