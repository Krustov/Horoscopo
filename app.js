// --- Data Models ---

const greekSigns = [
  { id: 'aries', name: 'Aries', dates: '21 Mar - 19 Abr', element: 'Fuego', icon: 'ph-fire', desc: 'Valiente, determinado, un líder nato. Aries se lanza a la aventura sin mirar atrás.' },
  { id: 'taurus', name: 'Tauro', dates: '20 Abr - 20 May', element: 'Tierra', icon: 'ph-plant', desc: 'Paciente, confiable y amante de la belleza. Tauro construye bases sólidas.' },
  { id: 'gemini', name: 'Géminis', dates: '21 May - 20 Jun', element: 'Aire', icon: 'ph-wind', desc: 'Adaptable, curioso y comunicativo. Géminis siempre busca aprender y conectar.' },
  { id: 'cancer', name: 'Cáncer', dates: '21 Jun - 22 Jul', element: 'Agua', icon: 'ph-drop', desc: 'Intuitivo, sentimental y protector. Cáncer valora profundamente el hogar y la familia.' },
  { id: 'leo', name: 'Leo', dates: '23 Jul - 22 Ago', element: 'Fuego', icon: 'ph-sun', desc: 'Creativo, apasionado y generoso. Leo brilla con luz propia e ilumina a los demás.' },
  { id: 'virgo', name: 'Virgo', dates: '23 Ago - 22 Sep', element: 'Tierra', icon: 'ph-leaf', desc: 'Leal, analítico y trabajador. Virgo encuentra la perfección en los detalles.' },
  { id: 'libra', name: 'Libra', dates: '23 Sep - 22 Oct', element: 'Aire', icon: 'ph-scales', desc: 'Diplomático, justo y social. Libra busca siempre la armonía y el equilibrio.' },
  { id: 'scorpio', name: 'Escorpio', dates: '23 Oct - 21 Nov', element: 'Agua', icon: 'ph-waves', desc: 'Apasionado, asertivo y valiente. Escorpio transforma y renace de las cenizas.' },
  { id: 'sagittarius', name: 'Sagitario', dates: '22 Nov - 21 Dic', element: 'Fuego', icon: 'ph-arrow-up-right', desc: 'Optimista, amante de la libertad e intelectual. Sagitario busca la verdad absoluta.' },
  { id: 'capricorn', name: 'Capricornio', dates: '22 Dic - 19 Ene', element: 'Tierra', icon: 'ph-mountain', desc: 'Responsable, disciplinado y maestro del autocontrol. Construye legados duraderos.' },
  { id: 'aquarius', name: 'Acuario', dates: '20 Ene - 18 Feb', element: 'Aire', icon: 'ph-cloud', desc: 'Progresista, original e independiente. Acuario mira hacia el futuro con visión.' },
  { id: 'pisces', name: 'Piscis', dates: '19 Feb - 20 Mar', element: 'Agua', icon: 'ph-fish-simple', desc: 'Compasivo, artístico e intuitivo. Piscis navega las profundidades del alma.' }
];

const chineseSigns = [
  { id: 'rat', name: 'Rata', years: '1984, 1996, 2008, 2020', icon: 'ph-mouse-simple', desc: 'Ingeniosa, versátil y amable. La rata usa su intuición para encontrar el mejor camino.' },
  { id: 'ox', name: 'Buey', years: '1985, 1997, 2009, 2021', icon: 'ph-cow', desc: 'Diligente, confiable, fuerte y determinado. Construye el éxito paso a paso.' },
  { id: 'tiger', name: 'Tigre', years: '1986, 1998, 2010, 2022', icon: 'ph-cat', desc: 'Valiente, competitivo y confiable. El tigre enfrenta la vida con una pasión fiera.' },
  { id: 'rabbit', name: 'Conejo', years: '1987, 1999, 2011, 2023', icon: 'ph-rabbit', desc: 'Elegante, compasivo y paciente. Busca la paz y evita los conflictos a toda costa.' },
  { id: 'dragon', name: 'Dragón', years: '1988, 2000, 2012, 2024', icon: 'ph-fire', desc: 'Confiado, inteligente y entusiasta. El dragón es el símbolo del poder y la buena fortuna.' },
  { id: 'snake', name: 'Serpiente', years: '1989, 2001, 2013, 2025', icon: 'ph-infinity', desc: 'Enigmática, sabia y profunda. La serpiente confía en sus propios instintos y elegancia.' }
  // Solamente algunos para mantenerlo dinámico pero conciso. Podrían añadirse los 12.
];

// Multiple Test Models
const testModels = {
  general: {
    title: "Test de Arquetipo Espiritual",
    questions: [
      { text: "¿A dónde acudes para recargar tu energía?", options: [{ text: "A la naturaleza compartiendo con amigos", value: 'creador' }, { text: "A un lugar apartado para meditar", value: 'sabio' }, { text: "A tomar acción y hacer ejercicio físico", value: 'heroe' }, { text: "A explorar el misterio de la noche", value: 'mistico' }] },
      { text: "¿Cómo sueles afrontar un obstáculo imprevisto?", options: [{ text: "Buscando soluciones creativas e innovadoras", value: 'creador' }, { text: "Analizando la causa raíz para aprender", value: 'sabio' }, { text: "Enfrentándolo de frente con valentía", value: 'heroe' }, { text: "Confiando en que el universo guía", value: 'mistico' }] },
      { text: "¿Qué aspecto valoras más en las personas?", options: [{ text: "Su capacidad de inspirar a otros", value: 'creador' }, { text: "Su intelecto y conocimiento", value: 'sabio' }, { text: "Su lealtad y coraje", value: 'heroe' }, { text: "Su intuición y empatía profunda", value: 'mistico' }] }
    ]
  }
};

const arquetiposResults = {
  creador: { name: 'El Creador Estelar', desc: 'Tienes una chispa divina. Transformas la nada en arte. Eres portador del fuego de Leo y la originalidad del Dragón. El mundo necesita de tu magia.'},
  sabio: { name: 'El Sabio Ancestral', desc: 'Buscas la verdad detrás de los velos. Tienes la profundidad de Virgo y la sabiduría de la Serpiente. Eres el faro que guía a otros en la oscuridad.'},
  heroe: { name: 'El Héroe Solar', desc: 'Tu coraje enciende el camino. No le temes a la batalla, ya sea interna o externa. Resuenas con la energía de Aries y la fuerza del Tigre.'},
  mistico: { name: 'El Místico Lunar', desc: 'Posees una conexión innegable con lo invisible. Sientes las mareas del universo. Tu esencia baila entre Piscis y el intuitivo Conejo.'}
};

// --- App State & Navigation ---

const appContent = document.getElementById('app-content');
const navLinks = document.querySelectorAll('.nav-links a');

function setActiveNav(id) {
  navLinks.forEach(link => link.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function renderHome() {
  setActiveNav('nav-home');
  appContent.innerHTML = `
    <section class="hero fade-in">
      <h1>Descubre tu Verdad Interior</h1>
      <p>Astra es tu portal hacia el autoconocimiento. Embárcate en un viaje a través de los arquetipos, los cuerpos terrestres y las constelaciones para descubrir qué secretos esconde el universo para ti.</p>
      <div class="hero-buttons">
        <button class="btn" onclick="startTestMode('general')">Descubrir mi Arquetipo</button>
        <button class="btn btn-outline" onclick="renderGreek()">Ver Horóscopo Occidental</button>
      </div>
    </section>
  `;
}

function renderGreek() {
  setActiveNav('nav-greek');
  let cardsHTML = greekSigns.map(sign => `
    <div class="card" onclick="openModal('${sign.name}', '${sign.dates}', '${sign.desc}', '${sign.icon}', '${sign.element}')">
      <i class="ph ${sign.icon} sign-icon"></i>
      <h3 class="sign-name">${sign.name}</h3>
      <div class="sign-dates">${sign.dates}</div>
    </div>
  `).join('');

  appContent.innerHTML = `
    <section class="fade-in">
      <h2>Horóscopo Griego (Occidental)</h2>
      <p style="margin-bottom: 2rem; opacity: 0.8; font-size: 1.1rem;">Basado en las constelaciones a lo largo de la eclíptica. Selecciona tu signo solar para conocer su arquetipo profundo.</p>
      <div class="grid-container">
        ${cardsHTML}
      </div>
    </section>
  `;
}

function renderChinese() {
  setActiveNav('nav-chinese');
  let cardsHTML = chineseSigns.map(sign => `
    <div class="card" onclick="openModal('${sign.name}', 'Años: ${sign.years}', '${sign.desc}', '${sign.icon}', 'Animal')">
      <i class="ph ${sign.icon} sign-icon"></i>
      <h3 class="sign-name">${sign.name}</h3>
      <div class="sign-dates">Años: ${sign.years}</div>
    </div>
  `).join('');

  appContent.innerHTML = `
    <section class="fade-in">
      <h2>Horóscopo Chino (Oriental)</h2>
      <p style="margin-bottom: 2rem; opacity: 0.8; font-size: 1.1rem;">Basado en el ciclo lunar de 12 años, cada uno representado por un animal sagrado.</p>
      <div class="grid-container">
        ${cardsHTML}
      </div>
    </section>
  `;
}

function renderTestsMenu() {
  setActiveNav('nav-test');
  appContent.innerHTML = `
    <section class="fade-in hero">
      <h1>Exámenes de Autoconocimiento</h1>
      <p>Astra posee distintos modelos seteados para realizar análisis precisos dependiendo de lo que busques descubrir en tu interior.</p>
      
      <div class="grid-container" style="margin-top:2rem;">
        <div class="card" onclick="startTestMode('general')">
          <i class="ph ph-sparkle sign-icon"></i>
          <h3 class="sign-name">Test de Arquetipo Espiritual</h3>
          <p class="sign-dates">Examina tus reacciones ante la vida para vincularte con tu ente primordial.</p>
        </div>
        <div class="card" style="opacity: 0.5; cursor: not-allowed;">
          <i class="ph ph-yin-yang sign-icon"></i>
          <h3 class="sign-name">Test de Dinámicas Relacionales</h3>
          <p class="sign-dates">Próximamente... Modelo predictivo en entrenamiento.</p>
        </div>
      </div>
    </section>
  `;
}

// --- Test State Machine ---

let currentTest = null;
let currentQuestionIndex = 0;
let testScores = {};

window.startTestMode = function(modelId) {
  currentTest = testModels[modelId];
  currentQuestionIndex = 0;
  testScores = {
    creador: 0,
    sabio: 0,
    heroe: 0,
    mistico: 0
  };
  renderTestQuestion();
};

function renderTestQuestion() {
  if (currentQuestionIndex >= currentTest.questions.length) {
    calculateTestResult();
    return;
  }

  const q = currentTest.questions[currentQuestionIndex];
  let optionsHTML = q.options.map(opt => `
    <button class="option-btn" onclick="selectTestOption('${opt.value}')">${opt.text}</button>
  `).join('');

  appContent.innerHTML = `
    <section class="fade-in" style="max-width: 700px; margin: 0 auto; background: var(--glass-bg); padding: 3rem; border-radius: 20px; border: 1px solid var(--glass-border);">
      <div class="test-header">
        <h2 style="margin-bottom: 0.5rem; color: var(--gold);">${currentTest.title}</h2>
        <p>Pregunta ${currentQuestionIndex + 1} de ${currentTest.questions.length}</p>
      </div>
      <div class="question-block">
        <div class="question-text">${q.text}</div>
        <div class="options-grid">
          ${optionsHTML}
        </div>
      </div>
    </section>
  `;
}

window.selectTestOption = function(value) {
  testScores[value]++;
  currentQuestionIndex++;
  renderTestQuestion();
};

function calculateTestResult() {
  // Find highest score
  let maxScore = -1;
  let resultId = 'mistico'; // default fallback
  
  for (let [key, val] of Object.entries(testScores)) {
    if (val > maxScore) {
      maxScore = val;
      resultId = key;
    }
  }

  const resultData = arquetiposResults[resultId];

  appContent.innerHTML = `
    <section class="fade-in result-card" style="max-width: 700px; margin: 0 auto; background: var(--glass-bg); padding: 3rem; border-radius: 20px; border: 1px solid var(--gold); box-shadow: 0 0 30px var(--gold-glow);">
      <i class="ph ph-magic-wand" style="font-size: 4rem; color: var(--gold); margin-bottom: 1rem;"></i>
      <h3>Tu Arquetipo es:</h3>
      <h1 class="result-title">${resultData.name}</h1>
      <p class="result-desc">${resultData.desc}</p>
      <div style="margin-top: 3rem;">
        <button class="btn" onclick="renderHome()">Finalizar</button>
      </div>
    </section>
  `;
}

// --- Modals ---

const modalOverlay = document.createElement('div');
modalOverlay.className = 'modal-overlay';
modalOverlay.innerHTML = `
  <div class="modal-content">
    <button class="close-btn" onclick="closeModal()"><i class="ph ph-x"></i></button>
    <div id="modal-body" style="text-align: center;"></div>
  </div>
`;
document.body.appendChild(modalOverlay);

window.openModal = function(name, subtitle, desc, icon, extra) {
  const modalBody = document.getElementById('modal-body');
  modalBody.innerHTML = `
    <i class="ph ${icon}" style="font-size: 5rem; color: var(--gold); margin-bottom: 1rem; text-shadow: 0 0 20px var(--gold-glow)"></i>
    <h2 style="font-size: 2.5rem; color: var(--gold); margin-bottom: 0.5rem;">${name}</h2>
    <div style="font-size: 1.1rem; opacity: 0.8; margin-bottom: 0.5rem;">${subtitle}</div>
    ${extra ? `<div style="display:inline-block; padding: 0.2rem 1rem; border: 1px solid var(--gold); border-radius: 20px; font-size: 0.8rem; margin-bottom: 2rem; color: var(--gold);">${extra}</div>` : ''}
    <p style="font-size: 1.2rem; line-height: 1.6;">${desc}</p>
  `;
  modalOverlay.classList.add('active');
};

window.closeModal = function() {
  modalOverlay.classList.remove('active');
};

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// --- Event Listeners ---

document.getElementById('nav-home').addEventListener('click', (e) => { e.preventDefault(); renderHome(); });
document.getElementById('nav-greek').addEventListener('click', (e) => { e.preventDefault(); renderGreek(); });
document.getElementById('nav-chinese').addEventListener('click', (e) => { e.preventDefault(); renderChinese(); });
document.getElementById('nav-test').addEventListener('click', (e) => { e.preventDefault(); renderTestsMenu(); });

// Init
renderHome();
