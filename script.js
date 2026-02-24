const translations = {
    en: {
        nav_mission: "Mission",
        nav_funds: "Funds",
        nav_transparency: "Transparency",
        hero_title: "Supporting Children in Uganda",
        hero_subtitle: "Bridging hope from the Netherlands.",
        sec_foreword_title: "Foreword",
        sec_foreword_text: "Welcome to our 2026 policy plan...",
        // ... (we will fill the rest)
    },
    nl: {
        nav_mission: "Missie",
        nav_funds: "Fondsen",
        nav_transparency: "Transparantie",
        hero_title: "Ondersteuning van kinderen in Oeganda",
        hero_subtitle: "Hoop overbruggen vanuit Nederland.",
        sec_foreword_title: "Voorwoord",
        sec_foreword_text: "Welkom bij ons beleidsplan voor 2026...",
        // ... (we will fill the rest)
    }
};

function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    document.documentElement.lang = lang;
}

function changeLanguage(lang) {
    localStorage.setItem('selectedLang', lang);
    const url = new URL(window.location);
    url.searchParams.set('lang', lang);
    window.history.pushState({}, '', url);
    applyTranslations(lang);
}

// Initialization
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const lang = urlParams.get('lang') || localStorage.getItem('selectedLang') || 'en';
    applyTranslations(lang);
});