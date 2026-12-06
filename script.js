/* ===== Translations ===== */
const translations = {
  es: {
    "brand.name": "EcoEstadística",
    "theme.light": "Modo claro",
    "theme.dark": "Modo oscuro",
    "currency.mxn": "MXN — Peso mexicano",
    "currency.usd": "USD — Dólar estadounidense",
    "nav.register": "Registrar residuos",
    "inst.kicker": "Proyecto desarrollado en",
    "hero.eyebrow": "SEPARAR • MEDIR • APROVECHAR",
    "hero.title": "Convierte tus residuos en <span>datos útiles</span>.",
    "hero.text": "Registra la cantidad de basura que produces, descubre qué porcentaje puede reciclarse o venderse y calcula cuánto material orgánico puede aprovecharse para hacer composta.",
    "hero.cta": "Comenzar registro ↓",
    "hero.card.title": "Tu basura también cuenta.",
    "hero.card.text": "Con una buena estadística podemos tomar mejores decisiones para reducir, reutilizar y reciclar.",
    "categories.eyebrow": "CLASIFICACIÓN",
    "categories.title": "Conoce tus residuos",
    "categories.subtitle": "Separa los materiales para saber cuánto generas y cómo puedes aprovecharlos.",
    "cat.organic.title": "Basura orgánica",
    "cat.organic.desc": "Restos de comida, frutas, verduras y hojas. Puede aprovecharse para producir <b>composta</b>.",
    "cat.pet.title": "PET",
    "cat.pet.desc": "Botellas y envases de plástico PET. Puede separarse, reciclarse y, según el precio local, <b>venderse</b>.",
    "cat.glass.title": "Vidrio",
    "cat.glass.desc": "Botellas y frascos de vidrio. Puede reutilizarse o enviarse a centros de reciclaje.",
    "cat.paper.title": "Papel",
    "cat.paper.desc": "Hojas, periódicos y cartón limpio. Separarlo facilita su reciclaje.",
    "cat.plastic.title": "Plástico",
    "cat.plastic.desc": "Envases y otros plásticos. Deben clasificarse correctamente antes de reciclarlos.",
    "calc.eyebrow": "CALCULADORA",
    "calc.title": "Registra tus residuos",
    "calc.subtitle": "Introduce los kilogramos recolectados. Los resultados se actualizarán automáticamente.",
    "field.organic": "🥬 Orgánica (kg)",
    "field.pet": "🧴 PET (kg)",
    "field.glass": "🫙 Vidrio (kg)",
    "field.paper": "📄 Papel (kg)",
    "field.plastic": "♻️ Plástico (kg)",
    "field.currency": "Moneda de cálculo",
    "field.price": "💰 Precio estimado del PET por kg",
    "field.price.hint": "Elige la moneda e introduce el precio por kilogramo que te ofrece tu centro de reciclaje. Cambiar de moneda no convierte automáticamente el precio.",
    "btn.update": "Actualizar estadísticas",
    "btn.reset": "Restablecer ejemplo",
    "btn.download": "📥 Descargar registro",
    "stat.total": "Total",
    "stat.total.desc": "residuos registrados",
    "stat.recyclable": "Reciclable",
    "stat.recyclable.desc": "PET + vidrio + papel + plástico",
    "stat.compost": "Composta",
    "stat.compost.desc": "materia orgánica",
    "stat.earnings": "Venta PET",
    "stat.earnings.desc": "ganancia estimada",
    "how.eyebrow": "¿CÓMO SACAR UNA ESTADÍSTICA?",
    "how.title": "Del residuo al resultado",
    "step.1.title": "Recolecta",
    "step.1.desc": "Durante un periodo determinado, pesa cada tipo de residuo por separado.",
    "step.2.title": "Registra",
    "step.2.desc": "Anota los kilogramos de orgánica, PET, vidrio, papel y plástico.",
    "step.3.title": "Calcula",
    "step.3.desc": "Suma las cantidades para conocer el total y calcula qué porcentaje representa cada material.",
    "step.4.title": "Aprovecha",
    "step.4.desc": "Destina la orgánica a composta y separa los materiales reciclables para su venta o reciclaje.",
    "formulas.eyebrow": "FÓRMULAS",
    "formulas.title": "¿Cómo se calculan los resultados?",
    "formula.total.title": "📊 Total de residuos",
    "formula.total.code": "Total = Orgánica + PET + Vidrio + Papel + Plástico",
    "formula.pct.title": "📈 Porcentaje",
    "formula.pct.code": "% = (cantidad del material ÷ total) × 100",
    "formula.earn.title": "💰 Venta de PET",
    "formula.earn.code": "Ganancia = kg de PET × precio por kg",
    "formula.compost.title": "🌱 Composta",
    "formula.compost.code": "Composta disponible ≈ kg de residuos orgánicos",
    "example.eyebrow": "EJEMPLO",
    "example.title": "Si recolectas 45 kg...",
    "example.text": "Con 15 kg de orgánica puedes separar esa cantidad para tu proceso de composta. Los 8 kg de PET pueden venderse si existe un comprador que lo reciba, mientras que vidrio, papel y plástico pueden enviarse a reciclaje.",
    "example.number.desc": "total registrado",
    "footer.text": "Separar residuos es el primer paso. Medirlos nos ayuda a mejorar.",
    "chart.organic": "Orgánica",
    "chart.pet": "PET",
    "chart.glass": "Vidrio",
    "chart.paper": "Papel",
    "chart.plastic": "Plástico",
	"nav.github": "Repositorio de GitHub",
	"nav.volverarriba": "Volver Arriba",
	"nav.avisodeprivacidad": "Aviso de Privacidad",
	"nav.documentacion": "Documentación",
	"nav.presentacion": "Presentación",
	"auth.message": "Al darle click a Continuar, aceptas que leíste los Aviso de Privacidad.",
	"nav.downloadapp": "Descargar Aplicación",
	/* ===== Aviso de privacidad ===== */
	"priv.back": "← Volver a EcoEstadística",
	"priv.title": "Aviso de privacidad integral",
	"priv.updated": "Última actualización: 5 de noviembre de 2026",
	"priv.s1.h": "1. Quién es el responsable",
	"priv.s1.1": "EcoEstadística es un proyecto web de educación ambiental. Los responsables del tratamiento de tus datos personales son sus autores: <strong>Aldebarán de Jesús Rojas Turrent, Saúl Adrián Toto Santos y Dylan Hernández Noguerola</strong>.",
	"priv.s1.2": "Domicilio para oír y recibir notificaciones: <span class=\"todo\">San Andrés Tuxtla, Veracruz.</span>.<br>\n    Correo de contacto para asuntos de privacidad: <span class=\"todo\">alderojasturrent@gmail.com</span>.",
	"priv.s2.h": "2. Qué datos personales tratamos",
	"priv.s2.1": "Cuándo",
	"priv.s2.2": "Datos",
	"priv.s2.3": "Al crear una cuenta",
	"priv.s2.4": "Nombre público (el que tú elijas; puede ser un seudónimo), correo electrónico y contraseña. La contraseña no se guarda: solo se guarda un resultado cifrado (hash con sal) que no permite recuperarla.",
	"priv.s2.5": "Al iniciar sesión",
	"priv.s2.6": "Una cookie de sesión llamada <code>eco_session</code> (HttpOnly, válida por 30 días o hasta que cierres sesión). En el servidor se guarda únicamente una huella cifrada de ese código y su fecha de vencimiento.",
	"priv.s2.7": "Al comentar",
	"priv.s2.8": "El texto de tu comentario, su fecha y hora, y tu nombre público, que se muestra a todas las personas que visiten el sitio.",
	"priv.s2.9": "Medidas de seguridad",
	"priv.s2.10": "Para frenar abusos (intentos repetidos de registro, de inicio de sesión o de publicación) se guardan temporalmente tu dirección IP y, en intentos fallidos de inicio de sesión, el correo escrito. Estos registros se eliminan de forma periódica.",
	"priv.s2.11": "En tu navegador",
	"priv.s2.12": "Tu preferencia de tema claro/oscuro se guarda en el almacenamiento local de tu navegador (<code>ecoestadistica-theme</code>). No se envía a nuestros servidores.",
	"priv.s2.13": "No recabamos datos personales sensibles. No usamos publicidad ni herramientas de analítica o seguimiento. Los datos que capturas en el registro y la calculadora de residuos se procesan en tu navegador y no se envían a nuestros servidores.",
	"priv.s3.h": "3. Para qué usamos tus datos",
	"priv.s3.1": "<strong>Finalidades necesarias</strong> (sin ellas no podemos darte el servicio):",
	"priv.s3.2": "Crear y administrar tu cuenta y mantener tu sesión iniciada.",
	"priv.s3.3": "Publicar tus comentarios y permitir que los borres.",
	"priv.s3.4": "Proteger el sitio contra abusos y accesos no autorizados.",
	"priv.s3.5": "<strong>Finalidades adicionales:</strong> no tenemos. No usamos tus datos para mercadotecnia, perfiles ni publicidad.",
	"priv.s4.h": "4. Mapa y ubicación",
	"priv.s4.1": "El botón «Usar mi ubicación» pide permiso a tu navegador. Si lo aceptas, tus coordenadas se usan en tu dispositivo para centrar el mapa; nosotros no las recibimos ni las guardamos. Al buscar lugares, tu navegador envía a OpenStreetMap/Overpass el área visible del mapa (no tu ubicación exacta). Puedes usar el mapa sin dar tu ubicación.",
	"priv.s5.h": "5. Con quién compartimos o a quién intervienen en el tratamiento",
	"priv.s5.1": "No vendemos ni cedemos tus datos. Para que el sitio funcione intervienen estos proveedores, que reciben datos técnicos como tu IP y tu navegador:",
	"priv.s5.2": "<strong>Cloudflare</strong> (alojamiento del sitio, servidor y base de datos; sus servidores pueden estar fuera de México).",
	"priv.s5.3": "<strong>jsDelivr</strong> (entrega de las librerías Chart.js y Leaflet).",
	"priv.s5.4": "<strong>OpenStreetMap</strong> (imágenes del mapa) y <strong>Overpass API</strong> (búsqueda de centros de acopio).",
	"priv.s5.5": "El enlace «Buscar también en Google Maps» solo se abre si tú lo pulsas, y a partir de ahí aplican las políticas de Google. También podemos comunicar datos cuando una autoridad competente lo exija conforme a la ley.",
	"priv.s6.h": "6. Tus derechos (acceso, rectificación, cancelación y oposición)",
	"priv.s6.1": "Tienes derecho a acceder a tus datos, rectificarlos, cancelarlos u oponerte a su tratamiento, así como a revocar tu consentimiento. Para ejercerlos, escribe al correo de la sección 1 con: tu nombre público y el correo con el que te registraste, el derecho que quieres ejercer y una descripción clara de tu solicitud. Te responderemos en los plazos que establece la ley.",
	"priv.s6.2": "Si cancelas tu cuenta, se eliminan también tus comentarios. Si consideras que se vulneró tu derecho a la protección de datos, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno, autoridad en la materia.",
	"priv.s7.h": "7. Conservación",
	"priv.s7.1": "Conservamos los datos de tu cuenta y tus comentarios mientras mantengas tu cuenta activa o hasta que pidas su eliminación. Los registros de seguridad (sección 2) se borran de forma periódica.",
	"priv.s8.h": "8. Menores de edad",
	"priv.s8.1": "Si eres menor de edad, usa las funciones de cuenta y comentarios solo con autorización de tu madre, padre o tutor.",
	"priv.s9.h": "9. Cambios a este aviso",
	"priv.s9.1": "Si este aviso cambia, publicaremos la nueva versión en esta misma página y actualizaremos la fecha de arriba.",
	"priv.s10.h": "10. Consentimiento",
	"priv.s10.1": "Al crear una cuenta o publicar un comentario manifiestas que leíste este aviso y consientes el tratamiento de tus datos conforme a él."
  },
  en: {
    "brand.name": "EcoStatistics",
    "theme.light": "Light mode",
    "theme.dark": "Dark mode",
    "currency.mxn": "MXN — Mexican peso",
    "currency.usd": "USD — US dollar",
    "nav.register": "Register waste",
    "inst.kicker": "Project developed at",
    "hero.eyebrow": "SEPARATE • MEASURE • REUSE",
    "hero.title": "Turn your waste into <span>useful data</span>.",
    "hero.text": "Record the amount of trash you produce, find out what percentage can be recycled or sold, and calculate how much organic material can be used to make compost.",
    "hero.cta": "Start recording ↓",
    "hero.card.title": "Your trash also counts.",
    "hero.card.text": "With good statistics we can make better decisions to reduce, reuse and recycle.",
    "categories.eyebrow": "CLASSIFICATION",
    "categories.title": "Know your waste",
    "categories.subtitle": "Separate the materials to know how much you generate and how you can use them.",
    "cat.organic.title": "Organic waste",
    "cat.organic.desc": "Food scraps, fruits, vegetables and leaves. Can be used to produce <b>compost</b>.",
    "cat.pet.title": "PET",
    "cat.pet.desc": "PET plastic bottles and containers. Can be separated, recycled and, depending on local prices, <b>sold</b>.",
    "cat.glass.title": "Glass",
    "cat.glass.desc": "Glass bottles and jars. Can be reused or sent to recycling centers.",
    "cat.paper.title": "Paper",
    "cat.paper.desc": "Sheets, newspapers and clean cardboard. Separating it makes recycling easier.",
    "cat.plastic.title": "Plastic",
    "cat.plastic.desc": "Containers and other plastics. They must be properly sorted before recycling.",
    "calc.eyebrow": "CALCULATOR",
    "calc.title": "Record your waste",
    "calc.subtitle": "Enter the kilograms collected. Results will update automatically.",
    "field.organic": "🥬 Organic (kg)",
    "field.pet": "🧴 PET (kg)",
    "field.glass": "🫙 Glass (kg)",
    "field.paper": "📄 Paper (kg)",
    "field.plastic": "♻️ Plastic (kg)",
    "field.currency": "Calculation currency",
    "field.price": "💰 Estimated PET price per kg",
    "field.price.hint": "Choose a currency and enter the price per kilogram offered by your recycling center. Changing currency does not automatically convert the price.",
    "btn.update": "Update statistics",
    "btn.reset": "Reset example",
    "btn.download": "📥 Download record",
    "stat.total": "Total",
    "stat.total.desc": "waste recorded",
    "stat.recyclable": "Recyclable",
    "stat.recyclable.desc": "PET + glass + paper + plastic",
    "stat.compost": "Compost",
    "stat.compost.desc": "organic matter",
    "stat.earnings": "PET sale",
    "stat.earnings.desc": "estimated earnings",
    "how.eyebrow": "HOW TO MAKE A STATISTIC?",
    "how.title": "From waste to result",
    "step.1.title": "Collect",
    "step.1.desc": "Over a given period, weigh each type of waste separately.",
    "step.2.title": "Record",
    "step.2.desc": "Write down the kilograms of organic, PET, glass, paper and plastic.",
    "step.3.title": "Calculate",
    "step.3.desc": "Add the amounts to find the total and calculate what percentage each material represents.",
    "step.4.title": "Reuse",
    "step.4.desc": "Send organic waste to compost and separate recyclable materials for sale or recycling.",
    "formulas.eyebrow": "FORMULAS",
    "formulas.title": "How are the results calculated?",
    "formula.total.title": "📊 Total waste",
    "formula.total.code": "Total = Organic + PET + Glass + Paper + Plastic",
    "formula.pct.title": "📈 Percentage",
    "formula.pct.code": "% = (material amount ÷ total) × 100",
    "formula.earn.title": "💰 PET sale",
    "formula.earn.code": "Earnings = kg of PET × price per kg",
    "formula.compost.title": "🌱 Compost",
    "formula.compost.code": "Available compost ≈ kg of organic waste",
    "example.eyebrow": "EXAMPLE",
    "example.title": "If you collect 45 kg...",
    "example.text": "With 15 kg of organic waste you can set that amount aside for your composting process. The 8 kg of PET can be sold if there is a buyer who accepts it, while glass, paper and plastic can be sent for recycling.",
    "example.number.desc": "total recorded",
    "footer.text": "Separating waste is the first step. Measuring it helps us improve.",
    "chart.organic": "Organic",
    "chart.pet": "PET",
    "chart.glass": "Glass",
    "chart.paper": "Paper",
    "chart.plastic": "Plastic",
	"nav.github": "GitHub Repository",
	"nav.volverarriba": "Back to Top",
	"nav.avisodeprivacidad": "Privacy Notice",
	"nav.documentacion": "Documentation (Spanish)",
	"nav.presentacion": "Presentation (Spanish)",
	"auth.message": "By clicking Continue, you agree that you have read the Privacy Policy.",
	"nav.downloadapp": "Download The App",
	/* ===== Aviso de privacidad ===== */
	"priv.back": "← Back to EcoStatistics",
	"priv.title": "Comprehensive Privacy Notice",
	"priv.updated": "Last updated: November 5, 2026",
	"priv.s1.h": "1. Who is responsible",
	"priv.s1.1": "EcoStatistics is an environmental education web project. The parties responsible for processing your personal data are its authors: <strong>Aldebarán de Jesús Rojas Turrent, Saúl Adrián Toto Santos and Dylan Hernández Noguerola</strong>.",
	"priv.s1.2": "Address for notifications: <span class=\"todo\">San Andrés Tuxtla, Veracruz.</span>.<br>\n    Contact email for privacy matters: <span class=\"todo\">alderojasturrent@gmail.com</span>.",
	"priv.s2.h": "2. What personal data we process",
	"priv.s2.1": "When",
	"priv.s2.2": "Data",
	"priv.s2.3": "When you create an account",
	"priv.s2.4": "Public name (whatever you choose; it can be a pseudonym), email address and password. Your password is not stored: only an encrypted result (a salted hash) is kept, which cannot be used to recover it.",
	"priv.s2.5": "When you log in",
	"priv.s2.6": "A session cookie named <code>eco_session</code> (HttpOnly, valid for 30 days or until you log out). The server stores only an encrypted fingerprint of that code and its expiration date.",
	"priv.s2.7": "When you comment",
	"priv.s2.8": "The text of your comment, its date and time, and your public name, which is shown to everyone who visits the site.",
	"priv.s2.9": "Security measures",
	"priv.s2.10": "To prevent abuse (repeated attempts to register, log in or post), your IP address is stored temporarily and, for failed login attempts, the email address entered. These records are deleted periodically.",
	"priv.s2.11": "In your browser",
	"priv.s2.12": "Your light/dark theme preference is stored in your browser's local storage (<code>ecoestadistica-theme</code>). It is not sent to our servers.",
	"priv.s2.13": "We do not collect sensitive personal data. We do not use advertising or analytics or tracking tools. The data you enter in the record and the waste calculator is processed in your browser and is not sent to our servers.",
	"priv.s3.h": "3. What we use your data for",
	"priv.s3.1": "<strong>Necessary purposes</strong> (without them we cannot provide the service):",
	"priv.s3.2": "Creating and managing your account and keeping you logged in.",
	"priv.s3.3": "Publishing your comments and allowing you to delete them.",
	"priv.s3.4": "Protecting the site against abuse and unauthorized access.",
	"priv.s3.5": "<strong>Additional purposes:</strong> we have none. We do not use your data for marketing, profiling or advertising.",
	"priv.s4.h": "4. Map and location",
	"priv.s4.1": "The “Use my location” button asks your browser for permission. If you accept, your coordinates are used on your device to center the map; we neither receive nor store them. When you search for places, your browser sends the visible area of the map (not your exact location) to OpenStreetMap/Overpass. You can use the map without sharing your location.",
	"priv.s5.h": "5. Who we share data with or who takes part in the processing",
	"priv.s5.1": "We do not sell or transfer your data. The following providers take part in making the site work and receive technical data such as your IP address and browser:",
	"priv.s5.2": "<strong>Cloudflare</strong> (hosting of the site, server and database; its servers may be located outside Mexico).",
	"priv.s5.3": "<strong>jsDelivr</strong> (delivery of the Chart.js and Leaflet libraries).",
	"priv.s5.4": "<strong>OpenStreetMap</strong> (map images) and <strong>Overpass API</strong> (search for collection centers).",
	"priv.s5.5": "The “Also search on Google Maps” link only opens if you click it, and from then on Google's policies apply. We may also disclose data when a competent authority requires it by law.",
	"priv.s6.h": "6. Your rights (access, rectification, cancellation and opposition)",
	"priv.s6.1": "You have the right to access your data, rectify it, cancel it or object to its processing, as well as to withdraw your consent. To exercise them, write to the email address in section 1 with: your public name and the email you registered with, the right you wish to exercise, and a clear description of your request. We will reply within the deadlines set by law.",
	"priv.s6.2": "If you delete your account, your comments are also deleted. If you believe your right to data protection has been violated, you may go to the Secretaría Anticorrupción y Buen Gobierno (Ministry of Anti-Corruption and Good Governance), the authority on the matter.",
	"priv.s7.h": "7. Retention",
	"priv.s7.1": "We keep your account data and comments while your account remains active or until you request their deletion. Security records (section 2) are deleted periodically.",
	"priv.s8.h": "8. Minors",
	"priv.s8.1": "If you are a minor, use the account and comment features only with the permission of your mother, father or guardian.",
	"priv.s9.h": "9. Changes to this notice",
	"priv.s9.1": "If this notice changes, we will publish the new version on this same page and update the date above.",
	"priv.s10.h": "10. Consent",
	"priv.s10.1": "By creating an account or posting a comment, you state that you have read this notice and consent to the processing of your data in accordance with it."
  }
};

/* ===== State ===== */
const defaults = { organic: 15, pet: 8, glass: 5, paper: 7, plastic: 10, price: 12 };
let currentLang = "es";
let currentCurrency = "MXN";

/* ===== Chart ===== */
const chartCanvas = document.getElementById("wasteChart");
const ctx = chartCanvas ? chartCanvas.getContext("2d") : null;
let chart = (ctx && typeof Chart !== "undefined") ? new Chart(ctx, {
  type: "doughnut",
  data: {
    labels: [
      translations.es["chart.organic"],
      translations.es["chart.pet"],
      translations.es["chart.glass"],
      translations.es["chart.paper"],
      translations.es["chart.plastic"]
    ],
    datasets: [{
      data: [15, 8, 5, 7, 10],
      backgroundColor: ["#4caf50", "#2196f3", "#00bcd4", "#ffc107", "#9c27b0"],
      borderWidth: 2,
      borderColor: "#fff"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "64%",
    plugins: {
      legend: { position: "bottom", labels: { usePointStyle: true, padding: 18 } },
      tooltip: {
        callbacks: {
          label: c => ` ${c.label}: ${c.raw.toFixed(1)} kg`
        }
      }
    }
  }
}) : null;

/* ===== Helpers ===== */
function value(id) {
  const n = parseFloat(document.getElementById(id).value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function money(n) {
  const locale = currentLang === "es" ? "es-MX" : "en-US";
  return n.toLocaleString(locale, { style: "currency", currency: currentCurrency });
}

/* ===== Update Stats ===== */
function updateStats() {
  if (!document.getElementById("wasteForm") || !chart) return;
  const organic = value("organic"), pet = value("pet"), glass = value("glass");
  const paper = value("paper"), plastic = value("plastic"), price = value("price");
  const total = organic + pet + glass + paper + plastic;
  const recyclable = pet + glass + paper + plastic;

  document.getElementById("total").textContent = `${total.toFixed(1)} kg`;
  document.getElementById("recyclable").textContent = `${recyclable.toFixed(1)} kg`;
  document.getElementById("compost").textContent = `${organic.toFixed(1)} kg`;
  document.getElementById("earnings").textContent = money(pet * price);

  chart.data.datasets[0].data = [organic, pet, glass, paper, plastic];
  chart.data.labels = [
    translations[currentLang]["chart.organic"],
    translations[currentLang]["chart.pet"],
    translations[currentLang]["chart.glass"],
    translations[currentLang]["chart.paper"],
    translations[currentLang]["chart.plastic"]
  ];
  chart.update();
}

/* ===== Apply Language ===== */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const pageTitle = document.body.dataset[lang === "es" ? "titleEs" : "titleEn"];
  document.title = pageTitle || (lang === "es" ? "EcoEstadística | Gestión de Residuos" : "EcoStatistics | Waste Management");
  const currencySelect = document.getElementById("currency");
  if (currencySelect) {
    currencySelect.options[0].textContent = translations[lang]["currency.mxn"];
    currencySelect.options[1].textContent = translations[lang]["currency.usd"];
  }

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const val = translations[lang][key];
    if (val !== undefined) {
      if (/<(span|b|strong|code|br)[\s>\/]/.test(val)) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    }
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  updateThemeLabel();
  updatePriceLabel();

  updateStats();
}

/* ===== Download Record ===== */
function downloadRecord() {
  const organic = value("organic"), pet = value("pet"), glass = value("glass");
  const paper = value("paper"), plastic = value("plastic"), price = value("price");
  const total = organic + pet + glass + paper + plastic;
  const recyclable = pet + glass + paper + plastic;
  const earnings = pet * price;
  const now = new Date().toLocaleString(currentLang === "es" ? "es-MX" : "en-US");

  const pct = (n) => total > 0 ? ((n / total) * 100).toFixed(1) + "%" : "0%";

  const lines = currentLang === "es"
    ? [
        "==========================================",
        "   ♻️  EcoEstadística — Registro de Residuos",
        "==========================================",
        "",
        `Fecha: ${now}`,
        "",
        "--- Residuos registrados (kg) ---",
        `  🥬 Orgánica:  ${organic.toFixed(1)} kg  (${pct(organic)})`,
        `  🧴 PET:       ${pet.toFixed(1)} kg  (${pct(pet)})`,
        `  🫙 Vidrio:    ${glass.toFixed(1)} kg  (${pct(glass)})`,
        `  📄 Papel:     ${paper.toFixed(1)} kg  (${pct(paper)})`,
        `  ♻️ Plástico:  ${plastic.toFixed(1)} kg  (${pct(plastic)})`,
        "",
        "--- Totales ---",
        `  Total de residuos:   ${total.toFixed(1)} kg`,
        `  Reciclable:          ${recyclable.toFixed(1)} kg`,
        `  Composta (orgánica): ${organic.toFixed(1)} kg`,
        "",
        "--- Venta de PET ---",
        `  Precio por kg: ${money(price)}`,
        `  Ganancia estimada: ${money(earnings)}`,
        "",
        "==========================================",
        "  EcoEstadística — Separar • Medir • Aprovechar",
        "  Aldebarán de Jesús Rojas Turrent",
        "  Saúl Adrían Toto Santos",
        "  Dylan Hernandez Noguerola",
        "=========================================="
      ]
    : [
        "==========================================",
        "   ♻️  EcoStatistics — Waste Record",
        "==========================================",
        "",
        `Date: ${now}`,
        "",
        "--- Recorded waste (kg) ---",
        `  🥬 Organic:  ${organic.toFixed(1)} kg  (${pct(organic)})`,
        `  🧴 PET:      ${pet.toFixed(1)} kg  (${pct(pet)})`,
        `  🫙 Glass:    ${glass.toFixed(1)} kg  (${pct(glass)})`,
        `  📄 Paper:    ${paper.toFixed(1)} kg  (${pct(paper)})`,
        `  ♻️ Plastic:  ${plastic.toFixed(1)} kg  (${pct(plastic)})`,
        "",
        "--- Totals ---",
        `  Total waste:     ${total.toFixed(1)} kg`,
        `  Recyclable:      ${recyclable.toFixed(1)} kg`,
        `  Compost (organic): ${organic.toFixed(1)} kg`,
        "",
        "--- PET sale ---",
        `  Price per kg: ${money(price)}`,
        `  Estimated earnings: ${money(earnings)}`,
        "",
        "==========================================",
        "  EcoStatistics — Separate • Measure • Reuse",
        "  Aldebarán de Jesús Rojas Turrent",
        "  Saúl Adrían Toto Santos",
        "  Dylan Hernandez Noguerola",
        "=========================================="
      ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `${currentLang === "es" ? "EcoEstadistica" : "EcoStatistics"}_record_${stamp}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ===== Event Listeners ===== */
document.getElementById("wasteForm")?.addEventListener("submit", e => {
  e.preventDefault();
  updateStats();
});

document.querySelectorAll("input").forEach(input =>
  input.addEventListener("input", updateStats)
);

document.getElementById("resetBtn")?.addEventListener("click", () => {
  Object.entries(defaults).forEach(([id, val]) => {
    document.getElementById(id).value = val;
  });
  updateStats();
});

document.getElementById("downloadBtn")?.addEventListener("click", downloadRecord);

document.getElementById("currency")?.addEventListener("change", e => {
  currentCurrency = e.target.value === "USD" ? "USD" : "MXN";
  updatePriceLabel();
  updateStats();
});

function updatePriceLabel() {
  const symbol = document.getElementById("currencySymbol");
  const priceLabel = document.querySelector("label[for=price]");
  if (symbol) symbol.textContent = currentCurrency === "USD" ? "US$" : "MX$";
  if (priceLabel) priceLabel.textContent = currentLang === "es" ? `💰 Precio estimado del PET por kg (${currentCurrency})` : `💰 Estimated PET price per kg (${currentCurrency})`;
}

function updateThemeLabel() {
  const dark = document.body.classList.contains("dark-mode");
  const label = document.querySelector("#themeToggle .theme-label");
  const toggle = document.getElementById("themeToggle");
  const text = translations[currentLang][dark ? "theme.light" : "theme.dark"];
  if (label) label.textContent = text;
  if (toggle) toggle.setAttribute("aria-label", text);
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

/* ===== Init ===== */
applyLanguage("es");
updateStats();

/* ===== Accessible theme switch and scroll animations ===== */
(() => {
  const body = document.body;
  const toggle = document.getElementById('themeToggle');
  const icon = toggle?.querySelector('.theme-icon');
  const label = toggle?.querySelector('.theme-label');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const applyTheme = (dark) => {
    body.classList.toggle('dark-mode', dark);
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.setAttribute('aria-label', translations[currentLang][dark ? 'theme.light' : 'theme.dark']);
    }
    if (icon) icon.textContent = dark ? '☀' : '☾';
    if (label) label.textContent = translations[currentLang][dark ? 'theme.light' : 'theme.dark'];
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#080a09' : '#123b2a');
  };
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('ecoestadistica-theme'); } catch (_) {}
  applyTheme(savedTheme === 'dark');
  updateThemeLabel();
  toggle?.addEventListener('click', () => {
    const dark = !body.classList.contains('dark-mode');
    applyTheme(dark);
    try { localStorage.setItem('ecoestadistica-theme', dark ? 'dark' : 'light'); } catch (_) {}
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    body.classList.add('js-motion');
    const revealItems = document.querySelectorAll('.section-heading, .category, .panel, .stats-panel, .steps article, .formula, .example-box, footer');
    revealItems.forEach((item, index) => {
      item.setAttribute('data-reveal', '');
      if (item.classList.contains('category') || item.matches('.steps article,.formula')) {
        item.style.setProperty('--reveal-delay', `${(index % 5) * 65}ms`);
      }
    });
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  }
})();