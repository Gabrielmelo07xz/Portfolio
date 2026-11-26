// ===================================================
// Menu Mobile
// ===================================================
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// ===================================================
// Botão Voltar ao Topo
// ===================================================
const backToTopButton = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.remove('hidden');
    } else {
        backToTopButton.classList.add('hidden');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===================================================
// Modal de Certificado
// ===================================================
function openCertModal(imgSrc) {
    const modal = document.getElementById('cert-modal');
    const modalImg = document.getElementById('cert-modal-img');
    modalImg.src = imgSrc;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeCertModal(event) {
    // Fecha ao clicar no X ou fora da imagem (não fecha ao clicar na própria imagem)
    if (event.target.id === 'cert-modal-img') return;
    const modal = document.getElementById('cert-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

// Ver Mais / Ver Menos - certificados
function toggleCerts() {
    const extras = document.querySelectorAll('.cert-extra');
    if (extras.length === 0) return;
    const btn = document.getElementById('cert-toggle-btn');
    const isHidden = extras[0].classList.contains('hidden');

    extras.forEach(el => el.classList.toggle('hidden', !isHidden));
    btn.textContent = isHidden ? 'Ver Menos' : 'Ver Mais';
}

// ===================================================
// Modal de Projeto
// ===================================================
// Para adicionar um projeto novo: crie um card na seção Projetos (no index.html)
// com onclick="openProjectModal(N)" e adicione aqui um objeto na mesma posição N
// (começando do zero).
const projectsData = [
    {
        title: "Tela de Login",
        image: "projetos/tela-login.png",
        description: "Tela de login responsiva desenvolvida com HTML, CSS e JavaScript. Conta com campos de e-mail e senha, opção de 'lembrar senha', recuperação de senha e link para cadastro de novo usuário.",
        tags: ["HTML5", "CSS3", "JavaScript"],
        demo: "https://gabrielmelo07xz.github.io/Tela-Login/",
        code: "https://github.com/Gabrielmelo07xz/Tela-Login"
    },
    {
        title: "Conversor BRL/USD",
        image: "projetos/conversor-brl-usd.png",
        description: "Aplicação que converte valores entre Real (BRL) e Dólar (USD). Interface simples e responsiva, focada em usabilidade.",
        tags: ["HTML5", "CSS3", "JavaScript"],
        demo: "https://gabrielmelo07xz.github.io/Conversor-BRL-USD/",
        code: "https://github.com/Gabrielmelo07xz/Conversor-BRL-USD"
    },
    {
        title: "GTA VI - Landing Page",
        image: "projetos/gta-vi-capa.png",
        description: "Landing page de pré-venda para o jogo GTA VI, com vídeo de fundo em loop, seções apresentando o jogo (mundo, personagens) e cards de compra com edições disponíveis para PS5 e Xbox Series X|S.",
        tags: ["HTML5", "CSS3", "JavaScript"],
        demo: "https://gabrielmelo07xz.github.io/GTA-Vi/",
        code: "https://github.com/Gabrielmelo07xz/GTA-Vi"
    }
];

function openProjectModal(index) {
    const project = projectsData[index];
    if (!project) return;

    document.getElementById('project-modal-img').src = project.image;
    document.getElementById('project-modal-img').alt = project.title;
    document.getElementById('project-modal-title').textContent = project.title;
    document.getElementById('project-modal-desc').textContent = project.description;
    document.getElementById('project-modal-demo').href = project.demo;

    const tagsContainer = document.getElementById('project-modal-tags');
    tagsContainer.innerHTML = '';
    project.tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'bg-[#1C1A1A] text-primary text-xs px-3 py-1 rounded-full';
        span.textContent = tag;
        tagsContainer.appendChild(span);
    });

    const modal = document.getElementById('project-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal(event) {
    const modal = document.getElementById('project-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

// Ver Mais / Ver Menos - projetos
function toggleProjects() {
    const extras = document.querySelectorAll('.project-extra');
    if (extras.length === 0) return;
    const btn = document.getElementById('project-toggle-btn');
    const isHidden = extras[0].classList.contains('hidden');

    extras.forEach(el => el.classList.toggle('hidden', !isHidden));
    btn.textContent = isHidden ? 'Ver Menos' : 'Ver Mais';
}

// Fecha os modais com a tecla Esc
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCertModal({ target: {} });
        closeProjectModal();
    }
});

// ===================================================
// Scroll suave ao clicar nos links do menu
// ===================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================================
// Formulário de Contato -> FormSubmit -> Gmail
// ===================================================
const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
const contactSubmitBtn = document.getElementById('contact-submit-btn');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    contactSubmitBtn.disabled = true;
    contactSubmitBtn.textContent = 'Enviando...';
    contactStatus.classList.add('hidden');

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    try {
        const response = await fetch('https://formsubmit.co/ajax/itsgabriel.mello@gmail.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            contactStatus.textContent = 'Mensagem enviada com sucesso! Vou responder em breve.';
            contactStatus.className = 'mt-4 text-sm text-center text-green-400';
            contactForm.reset();
        } else {
            throw new Error('Falha no envio');
        }
    } catch (error) {
        console.error('Erro FormSubmit:', error);
        contactStatus.textContent = 'Não foi possível enviar agora. Tente novamente ou me chame por e-mail direto.';
        contactStatus.className = 'mt-4 text-sm text-center text-red-400';
    } finally {
        contactStatus.classList.remove('hidden');
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = 'Enviar Mensagem';
    }
});