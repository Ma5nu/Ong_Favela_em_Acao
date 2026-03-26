/* =========================================================================
   API SERVICES - PREPARADO PARA BANCO DE DADOS
   Quando você construir seu backend/banco de dados (Ex: Node, PHP, Python),
   basta substituir o conteúdo dentro destas funções por chamadas HTTP (fetch).
   Atualmente elas "simulam" a mesma assincronicidade (async/await)
   mas usam o LocalStorage da sua máquina.
   ========================================================================= */

   const defaultData = {
    home: {
        title: "Transformando Realidades <br/>com Cultura e Ação Social",
        teaser: "O Coletivo Favela em Ação atua transformando vidas na comunidade, promovendo educação, cultura e assistência para quem mais precisa.",
        heroImg: "assets/hero.png"
    },
    campanhasSubtitle: "Juntos fazemos a diferença nas datas especiais.",
    projetos: [
        { title: "Alfabetização", desc: "Ajuda a desenvolver a leitura, a escrita, a comunicação, as ideias e os pensamentos, formando cidadãos críticos e conscientes.", category: "Educação", img: "" },
        { title: "Reforço Escolar", desc: "Ajuda os alunos a superarem dificuldades de aprendizagem, consolidando o conhecimento e melhorando o desempenho escolar.", category: "Educação", img: "" },
        { title: "Boxe", desc: "Auxilia e promove disciplina, autocontrole, coordenação motora e o seu potencial como pessoas e cidadãos.", category: "Esporte", img: "" },
        { title: "Balé Clássico", desc: "Estimula o desenvolvimento do corpo e suas potencialidades como a coordenação motora e educação postural, além de noções de musicalidade, ritmo, expressividade.", category: "Dança", img: "" },
        { title: "Contação de Histórias", desc: "Desenvolve a atenção, a concentração, o vocabulário, a memória e o raciocínio. Além disso, também estimula a curiosidade, a imaginação e a criatividade da criança.", category: "Cultura", img: "" },
        { title: "Ed. Ambiental", desc: "Formação de valores, conhecimentos e competências que contribuam para a conservação do meio ambiente.", category: "Meio Ambiente", img: "" }
    ],
    campanhas: [
        { title: "Natal em Ação", obj: "Arrecadar brinquedos e cestas básicas para promover um final de ano mais digno e feliz para as famílias cadastradas.", img: "assets/campanha.png" },
        { title: "Dia das Crianças", obj: "Proporcionar um dia repleto de brincadeiras, lanches e presentes, garantindo o direito de brincar a centenas de crianças da favela.", img: "assets/oficina.png" },
        { title: "Páscoa Solidária", obj: "Distribuir ovos de chocolate e realizar oficinas temáticas para reacender a esperança e o amor ao próximo.", img: "assets/hero.png" }
    ]
};

const defaultComments = [
    { name: "Maria Clara", text: "Excelente iniciativa! Vocês estão mudando o bairro." },
    { name: "João Pedro", text: "Tenho muito orgulho de ver esse projeto crescer." }
];

const API = {
    
    // 1. DADOS PRINCIPAIS DO SITE
    async getSiteData() {
        return new Promise(resolve => {
            setTimeout(() => {
                let data = localStorage.getItem('favela_AppDB');
                resolve(data ? JSON.parse(data) : JSON.parse(JSON.stringify(defaultData)));
            }, 200); // Simulando delay do Banco de Dados
        });
    },

    async saveSiteData(payload) {
        return new Promise(resolve => {
            setTimeout(() => {
                // Aqui entraria: fetch('/api/atualizar', { method: 'POST', body: ... })
                localStorage.setItem('favela_AppDB', JSON.stringify(payload));
                resolve({ success: true });
            }, 300);
        });
    },

    // 2. ENVIO DE FORMULÁRIO DE CONTATO
    async submitContact(formData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Aqui entraria: fetch('/api/contato', { method: 'POST', body: ... })
                console.log("SUCESSO: Formulário salvo no Banco de Dados:", formData);
                
                // Salvando no localstorage só pra provar que guardou (Opcional)
                let forms = JSON.parse(localStorage.getItem('favela_FormsDB') || "[]");
                forms.push({ ...formData, data: new Date().toISOString() });
                localStorage.setItem('favela_FormsDB', JSON.stringify(forms));

                resolve({ success: true, message: "Mensagem recebida!" });
            }, 600);
        });
    },

    // 3. AUTENTICAÇÃO E LOGIN
    async login(password) {
        return new Promise(resolve => {
            setTimeout(() => {
                // Exemplo real: fetch('/api/login', { method: 'POST', body: JSON.stringify({pass: password}) })
                if(password === "admin123") {
                    resolve({ success: true, token: "jwt_token_admin_ficticio" });
                } else {
                    resolve({ success: false, message: "Senha Incorreta" });
                }
            }, 500);
        });
    },

    // 4. COMENTÁRIOS E FEEDBACKS
    async getComments() {
        return new Promise(resolve => {
            setTimeout(() => {
                // fetch('/api/comentarios')
                let comments = localStorage.getItem('favela_CommentsDB');
                resolve(comments ? JSON.parse(comments) : [...defaultComments]);
            }, 200);
        });
    },

    async submitComment(commentData) {
        return new Promise(resolve => {
            setTimeout(() => {
                // fetch('/api/comentarios', { method: 'POST' ... })
                let comments = JSON.parse(localStorage.getItem('favela_CommentsDB')) || [...defaultComments];
                comments.unshift({ ...commentData, id: Date.now() }); // Insert at beginning
                localStorage.setItem('favela_CommentsDB', JSON.stringify(comments));
                resolve({ success: true, data: commentData });
            }, 300);
        });
    }

};

/* =========================================================================
   CORE DA APLICAÇÃO FRONT-END
   ========================================================================= */

let appData = null; // Variável global de estado

// Inicialização Assíncrona do App
async function initApp() {
    // Busca dados no "Banco" via API Service
    appData = await API.getSiteData();
    renderApp();
    loadComments();
}

async function saveData() {
    const btnSalvarList = document.querySelectorAll('.admin-section .btn-primary');
    btnSalvarList.forEach(btn => btn.innerText = "Salvando no BD...");

    await API.saveSiteData(appData);
    
    btnSalvarList.forEach(btn => btn.innerText = "Salvar Alterações");
    renderApp();
    alert("Dados salvos e sincronizados com a API com sucesso!");
}

/* Rendering Logic */
function renderApp() {
    // 1. Home Texts
    const dynHeroTitle = document.getElementById('dyn-hero-title');
    const dynHeroTeaser = document.getElementById('dyn-hero-teaser');
    const heroBg = document.getElementById('hero-section-bg');
    
    if(dynHeroTitle) dynHeroTitle.innerHTML = appData.home.title;
    if(dynHeroTeaser) dynHeroTeaser.innerHTML = appData.home.teaser;
    if(heroBg) heroBg.style.backgroundImage = `linear-gradient(to bottom, rgba(15, 76, 129, 0.7), rgba(15, 76, 129, 0.9)), url('${appData.home.heroImg}')`;

    // Admin Inputs
    const editHeroTitle = document.getElementById('editHeroTitle');
    if(editHeroTitle) editHeroTitle.value = appData.home.title.replace(/<br\s*[\/]?>/gi, " ");
    const editHeroTeaser = document.getElementById('editHeroTeaser');
    if(editHeroTeaser) editHeroTeaser.value = appData.home.teaser;
    const editHeroImg = document.getElementById('editHeroImg');
    if(editHeroImg) editHeroImg.value = appData.home.heroImg;

    // 2. Projetos
    const projContainer = document.getElementById('projetos-container');
    const adminProjList = document.getElementById('admin-projetos-list');
    
    if(projContainer) projContainer.innerHTML = '';
    if(adminProjList) adminProjList.innerHTML = '';

    const badgeColors = ['badge-lilac', 'badge-yellow', 'badge-orange', 'badge-green'];
    const icons = ['bx-book', 'bx-book-open', 'bx-run', 'bx-music', 'bx-user-voice', 'bx-leaf'];

    appData.projetos.forEach((proj, index) => {
        const colorClass = badgeColors[index % badgeColors.length];
        const iconClass = icons[index % icons.length];
        
        let imgHtml = proj.img 
            ? `<img src="${proj.img}" alt="${proj.title}" class="project-img">` 
            : `<div class="placeholder-img" style="background:var(--color-primary);"><i class='bx ${iconClass}'></i></div>`;

        if(projContainer) {
            projContainer.innerHTML += `
                <div class="project-card fade-scroll visible">
                    ${imgHtml}
                    <div class="project-info">
                        <div><span class="badge ${colorClass}">${proj.category || 'Geral'}</span></div>
                        <h3>${proj.title}</h3>
                        <p class="desc">${proj.desc}</p>
                    </div>
                </div>
            `;
        }

        if(adminProjList) {
            adminProjList.innerHTML += `
                <div class="admin-item-card">
                    <div class="admin-item-info">
                        <strong>${proj.title}</strong>
                        <span>${proj.category}</span>
                    </div>
                    <div class="admin-item-actions">
                        <button onclick="openProjectModal(${index})" title="Editar"><i class='bx bx-edit'></i></button>
                        <button onclick="deleteProject(${index})" class="del-btn" title="Excluir"><i class='bx bx-trash'></i></button>
                    </div>
                </div>
            `;
        }
    });

    // 3. Campanhas
    const campTitleInfo = document.getElementById('dyn-campanha-subtitle');
    const campContainer = document.getElementById('campanhas-container');
    const adminCampList = document.getElementById('admin-campanhas-list');
    
    if(campTitleInfo) campTitleInfo.innerText = appData.campanhasSubtitle || "Juntos fazemos a diferença nas datas especiais.";
    
    const editCampSub = document.getElementById('editCampanhasSubtitle');
    if(editCampSub) editCampSub.value = appData.campanhasSubtitle || "";

    if(campContainer) campContainer.innerHTML = '';
    if(adminCampList) adminCampList.innerHTML = '';

    appData.campanhas.forEach((camp, index) => {
        let isReverse = index % 2 !== 0 ? 'reverse' : '';
        let imgHtml = camp.img ? 
            `<img src="${camp.img}" class="campaign-img">` : 
            `<div class="placeholder-campaign kids-day"><i class='bx bx-party'></i></div>`;

        if(campContainer) {
            campContainer.innerHTML += `
                <div class="campaign-item ${isReverse} fade-scroll visible">
                    ${imgHtml}
                    <div class="campaign-text">
                        <h3>${camp.title}</h3>
                        <p class="obj"><strong>Objetivo:</strong> ${camp.obj}</p>
                        <a href="https://wa.me/5521999999999?text=Quero%20participar!" target="_blank" class="btn btn-primary pulse-btn">PARTICIPE</a>
                    </div>
                </div>
            `;
        }

        if(adminCampList) {
            adminCampList.innerHTML += `
                <div class="admin-item-card" style="flex-direction:column; align-items:flex-start; gap:0.5rem;">
                    <strong>${camp.title}</strong>
                    <input type="text" id="admin_camp_title_${index}" value="${camp.title}" style="width:100%; padding:0.5rem; border:1px solid #ccc; border-radius:4px;">
                    <span>Objetivo:</span>
                    <textarea id="admin_camp_obj_${index}" style="width:100%; padding:0.5rem; border:1px solid #ccc; border-radius:4px;" rows="2">${camp.obj}</textarea>
                    <span>Imagem (URL):</span>
                    <input type="text" id="admin_camp_img_${index}" value="${camp.img || ''}" style="width:100%; padding:0.5rem; border:1px solid #ccc; border-radius:4px;">
                </div>
            `;
        }
    });
}

// Comments Logic
async function loadComments() {
    const commentsList = document.getElementById('commentsList');
    if(!commentsList) return;
    
    const comments = await API.getComments();
    commentsList.innerHTML = '';
    
    comments.forEach(c => {
        commentsList.innerHTML += `
            <div style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; padding: 1rem;">
                <strong style="color:var(--color-yellow); display:block; margin-bottom:0.5rem;">${c.name}</strong>
                <p style="color:white; margin:0; line-height: 1.4;">"${c.text}"</p>
            </div>
        `;
    });
}

// Form Listeners
document.addEventListener('DOMContentLoaded', () => {

    initApp();

    // Verificação de Autenticação Automática
    if (sessionStorage.getItem('favelaAdminToken')) {
        document.getElementById('nav-item-admin').style.display = 'block';
    }

    // Modal de Login
    const adminTrigger = document.getElementById('admin-trigger');
    const modalLogin = document.getElementById('modal-login');
    const loginForm = document.getElementById('loginForm');
    
    if(adminTrigger) {
        adminTrigger.addEventListener('click', () => {
            modalLogin.classList.add('active');
            document.getElementById('loginError').style.display = 'none';
        });
    }

    window.closeLoginModal = () => {
        modalLogin.classList.remove('active');
        if(loginForm) loginForm.reset();
    };

    if(loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('loginBtn');
            const pass = document.getElementById('adminPassword').value;
            
            btn.innerText = "Verificando...";
            const response = await API.login(pass);
            
            if(response.success) {
                sessionStorage.setItem('favelaAdminToken', response.token);
                document.getElementById('nav-item-admin').style.display = 'block';
                closeLoginModal();
                btn.innerText = "Entrar";
                
                // Redireciona visualmente para a aba Admin
                const adminBtn = document.querySelector('.nav-btn[data-target="admin"]');
                if(adminBtn) adminBtn.click();
            } else {
                document.getElementById('loginError').style.display = 'block';
                btn.innerText = "Entrar";
            }
        });
    }

    const commentForm = document.getElementById('commentForm');
    if(commentForm) {
        commentForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('commentSubmitBtn');
            const originalBtn = btn.innerText;
            btn.innerText = "Enviando...";
            
            let cName = document.getElementById('commentName').value;
            let cText = document.getElementById('commentText').value;

            await API.submitComment({ name: cName, text: cText });
            
            commentForm.reset();
            btn.innerText = originalBtn;
            await loadComments();
        });
    }

    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('contactSubmitBtn');
            const originalBtnText = btn.innerText;
            btn.innerText = "Registrando no BD...";

            let contactData = {
                name: document.getElementById('contactName').value,
                phone: document.getElementById('contactPhone').value,
                message: document.getElementById('contactMessage').value,
            };

            await API.submitContact(contactData);
            
            btn.innerText = "Sucesso!";
            btn.style.background = "var(--color-green)";
            
            setTimeout(() => {
                contactForm.reset();
                btn.innerText = originalBtnText;
                btn.style.background = ""; // reset
            }, 3000);
        });
    }

    /* --- Navigation Tabs Logic --- */
    const navButtons = document.querySelectorAll('.nav-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const innerNavTriggers = document.querySelectorAll('.nav-trigger');

    function switchTab(targetId) {
        tabContents.forEach(tab => tab.classList.remove('active-tab'));
        navButtons.forEach(btn => btn.classList.remove('active'));

        const targetTab = document.getElementById(targetId);
        if (targetTab) targetTab.classList.add('active-tab');

        const targetBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);
        if (targetBtn) targetBtn.classList.add('active');

        window.scrollTo(0, 0);
        initScrollAnimations();
    }

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.target);
            const navLinks = document.querySelector('.nav-links');
            if(navLinks.classList.contains('show')) navLinks.classList.remove('show');
        });
    });

    innerNavTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.target);
        });
    });

    /* --- Admin Dashboard Tabs Logic --- */
    const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
    const adminSections = document.querySelectorAll('.admin-section');
    adminTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            adminTabBtns.forEach(b => b.classList.remove('active'));
            adminSections.forEach(s => s.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });

    /* --- Mobile Menu Toggle --- */
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });

    function initScrollAnimations() {
        // ... (já implementado, mantemos na renderização)
    }

});

/* --- Global Admin Logic Exposed --- */
window.saveAdminTexts = () => {
    appData.home.title = document.getElementById('editHeroTitle').value;
    appData.home.teaser = document.getElementById('editHeroTeaser').value;
    appData.home.heroImg = document.getElementById('editHeroImg').value;
    saveData();
};

window.saveAdminCampaigns = () => {
    appData.campanhasSubtitle = document.getElementById('editCampanhasSubtitle').value;
    appData.campanhas.forEach((camp, index) => {
        camp.title = document.getElementById(`admin_camp_title_${index}`).value;
        camp.obj = document.getElementById(`admin_camp_obj_${index}`).value;
        camp.img = document.getElementById(`admin_camp_img_${index}`).value;
    });
    saveData();
};

window.deleteProject = (index) => {
    if(confirm("Tem certeza que deseja excluir este projeto do Banco de Dados?")) {
        appData.projetos.splice(index, 1);
        saveData();
    }
};

window.openProjectModal = (index = -1) => {
    document.getElementById('modal-projeto').classList.add('active');
    document.getElementById('modal-project-index').value = index;

    if(index > -1) {
        let proj = appData.projetos[index];
        document.getElementById('modal-project-title').innerText = "Editar Projeto (BD)";
        document.getElementById('modProjTitle').value = proj.title;
        document.getElementById('modProjDesc').value = proj.desc;
        document.getElementById('modProjCat').value = proj.category;
        document.getElementById('modProjImg').value = proj.img;
    } else {
        document.getElementById('modal-project-title').innerText = "Novo Projeto (BD)";
        document.getElementById('modProjTitle').value = "";
        document.getElementById('modProjDesc').value = "";
        document.getElementById('modProjCat').value = "";
        document.getElementById('modProjImg').value = "";
    }
};

window.closeModal = () => {
    document.getElementById('modal-projeto').classList.remove('active');
};

window.saveProjectModal = () => {
    let idx = parseInt(document.getElementById('modal-project-index').value);
    let proj = {
        title: document.getElementById('modProjTitle').value,
        desc: document.getElementById('modProjDesc').value,
        category: document.getElementById('modProjCat').value,
        img: document.getElementById('modProjImg').value
    };

    if(idx > -1) appData.projetos[idx] = proj;
    else appData.projetos.push(proj);

    closeModal();
    saveData();
};

window.resetFactoryData = () => {
    if(confirm("CUIDADO! Isso irá resetar todos os dados do seu App local. Quer continuar?")) {
        localStorage.clear();
        location.reload();
    }
};

window.logoutAdmin = () => {
    if(confirm("Deseja realmente sair do painel do administrador?")) {
        sessionStorage.removeItem('favelaAdminToken');
        document.getElementById('nav-item-admin').style.display = 'none';
        
        // Redireciona para a página inicial
        const homeBtn = document.querySelector('.nav-btn[data-target="inicio"]');
        if(homeBtn) homeBtn.click();
    }
};
