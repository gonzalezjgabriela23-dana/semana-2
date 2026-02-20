/* ============================================
   SISTEMA DE GESTIÓN DE PROYECTOS DE CONSTRUCCIÓN
   ============================================ */

// ============================================
// 1️⃣ Datos del sistema (Dominio Construcción)
// ============================================

const entityData = {
  name: 'BuildManager Pro',
  description: 'Sistema web para planificar, supervisar y controlar proyectos de construcción en tiempo real.',
  identifier: 'SGPC-2026',

  contact: {
    email: 'soporte@buildmanager.com',
    phone: '+57 300 000 0000',
    location: 'Colombia'
  },

  // Módulos del sistema
  items: [
    { name: 'Gestión de Cronogramas', level: 95, category: 'Planificación' },
    { name: 'Control de Presupuesto', level: 90, category: 'Finanzas' },
    { name: 'Inventario de Materiales', level: 85, category: 'Logística' },
    { name: 'Asignación de Personal', level: 88, category: 'Recursos Humanos' },
    { name: 'Reportes Automáticos', level: 92, category: 'Análisis' },
    { name: 'Alertas de Retrasos', level: 87, category: 'Seguimiento' }
  ],

  links: [
    { platform: 'GitHub', url: 'https://github.com/', icon: '💻' },
    { platform: 'Documentación', url: '#', icon: '📄' }
  ],

  stats: {
    totalProjects: 24,
    activeProjects: 10,
    completedProjects: 14,
    systemEfficiency: 93
  }
};

// ============================================
// 2️⃣ Referencias al DOM
// ============================================

const entityName = document.getElementById('userName');
const entityDescription = document.getElementById('userBio');
const entityLocation = document.getElementById('userLocation');
const itemsList = document.getElementById('skillsList');
const statsContainer = document.getElementById('stats');
const socialLinks = document.getElementById('socialLinks');
const themeToggle = document.getElementById('themeToggle');
const toggleItemsBtn = document.getElementById('toggleSkills');
const copyBtn = document.getElementById('copyEmailBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// ============================================
// 3️⃣ Renderizar información básica
// ============================================

const renderBasicInfo = () => {
  const {
    name,
    description,
    contact: { location }
  } = entityData;

  entityName.textContent = name;
  entityDescription.innerHTML = `<p>${description}</p>`;
  entityLocation.textContent = `📍 ${location}`;
};

// ============================================
// 4️⃣ Renderizar módulos (items)
// ============================================

const renderItems = (showAll = false) => {
  const { items } = entityData;

  const itemsToShow = showAll ? items : items.slice(0, 4);

  const itemsHtml = itemsToShow.map(item => {
    const { name, level } = item;

    return `
      <div class="skill-item">
        <div class="skill-name">${name}</div>
        <div class="skill-level">
          <span>${level}%</span>
          <div class="skill-bar">
            <div class="skill-bar-fill" style="width: ${level}%"></div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  itemsList.innerHTML = itemsHtml;
};

// ============================================
// 5️⃣ Renderizar enlaces
// ============================================

const renderLinks = () => {
  const { links } = entityData;

  const linksHtml = links.map(link => {
    const { platform, url, icon } = link;

    return `
      <a href="${url}" target="_blank" class="social-link">
        ${icon} ${platform}
      </a>
    `;
  }).join('');

  socialLinks.innerHTML = linksHtml;
};

// ============================================
// 6️⃣ Renderizar estadísticas
// ============================================

const renderStats = () => {
  const { stats } = entityData;

  const statsArray = [
    { label: 'Proyectos Totales', value: stats.totalProjects },
    { label: 'Proyectos Activos', value: stats.activeProjects },
    { label: 'Proyectos Finalizados', value: stats.completedProjects },
    { label: 'Eficiencia (%)', value: `${stats.systemEfficiency}%` }
  ];

  const statsHtml = statsArray.map(stat => `
    <div class="stat-item">
      <span class="stat-value">${stat.value}</span>
      <span class="stat-label">${stat.label}</span>
    </div>
  `).join('');

  statsContainer.innerHTML = statsHtml;
};

// ============================================
// 7️⃣ Cambio de tema
// ============================================

const toggleTheme = () => {
  const currentTheme = document.documentElement.dataset.theme;
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  document.documentElement.dataset.theme = newTheme;
  themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';

  localStorage.setItem('theme', newTheme);
};

const loadTheme = () => {
  const savedTheme = localStorage.getItem('theme') ?? 'light';

  document.documentElement.dataset.theme = savedTheme;
  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
};

// ============================================
// 8️⃣ Copiar información
// ============================================

const copyInfo = () => {
  const { name, description, contact } = entityData;

  const infoText = `
${name}
${description}
Contacto: ${contact.email}
`.trim();

  navigator.clipboard.writeText(infoText);

  showToast('✅ Información copiada correctamente');
};

const showToast = message => {
  toastMessage.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
};

// ============================================
// 9️⃣ Mostrar / Ocultar módulos
// ============================================

let showingAllItems = false;

const handleToggleItems = () => {
  showingAllItems = !showingAllItems;

  renderItems(showingAllItems);

  toggleItemsBtn.textContent =
    showingAllItems ? 'Mostrar menos' : 'Mostrar más';
};

// ============================================
// 🔟 Event Listeners
// ============================================

themeToggle.addEventListener('click', toggleTheme);
toggleItemsBtn.addEventListener('click', handleToggleItems);
copyBtn.addEventListener('click', copyInfo);

// ============================================
// 1️⃣1️⃣ Inicializar
// ============================================

const init = () => {
  loadTheme();
  renderBasicInfo();
  renderItems();
  renderLinks();
  renderStats();

  console.log('✅ Sistema de Gestión de Construcción inicializado correctamente');
};

init();
