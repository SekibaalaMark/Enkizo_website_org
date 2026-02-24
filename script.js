const translations = {
    en: {
        nav_mission: "Mission",
        nav_funds: "Funds",
        nav_transparency: "Transparency",
        hero_title: "Supporting Children in Uganda",
        hero_subtitle: "Bridging hope from the Netherlands.",
        sec_foreword_title: "Foreword",
        sec_foreword_text: "Welcome to our 2026 policy plan...",
        foreword_title: "Foreword",
        foreword_p1: "Before you lies the policy plan of the Enkizo Foundation. This foundation is committed to providing young people in Uganda with the opportunity to pursue vocational training. Enkizo means 'a chosen opportunity' in Luganda.This plan describes the origin of the foundation, the ambitions it has, the vision and mission, and the associated objectives.The board will present a preliminary annual report, which will provide accountability for the initial choices made based on the policy plan.",
        //foreword_p2: "Enkizo means 'a chosen opportunity' in Luganda. This plan describes the origin of the foundation, the ambitions it has, the vision and mission, and the associated objectives. The board will present a preliminary annual report, which will provide accountability for the initial choices made based on the policy plan.",
        board_title: "On behalf of the foundation:",
        role_chair: "Chairperson",
        role_sec: "Secretary",
        role_treasurer: "Treasurer",
        role_member: "Board Member"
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
        foreword_title: "Voorwoord",
        foreword_p1: "Voor u ligt het beleidsplan van Stichting Enkizo. Deze stichting wijdt zich aan het bieden van mogelijkheden voor jongeren in Oeganda om een beroepsopleiding te volgen; in het Luganda betekent Enkizo dan ook ‘een uitgelezen kans’. In dit document worden het ontstaan van de stichting, de ambities, de visie en missie, alsmede de bijbehorende doelstellingen uiteengezet. Voorts zal het bestuur een voorlopig jaarverslag presenteren, waarin verantwoording wordt afgelegd over de initiële keuzes die op basis van dit beleidsplan zijn gemaakt.",
        //foreword_p2: "Enkizo betekent 'een uitgelezen kans' in het Luganda. Dit plan beschrijft het ontstaan van de stichting, de ambities, de visie en missie, en de bijbehorende doelstellingen. Het bestuur zal een voorlopig jaarverslag presenteren, waarin verantwoording wordt afgelegd over de eerste keuzes op basis van dit beleidsplan.",
        board_title: "Namens de stichting:",
        role_chair: "Voorzitter",
        role_sec: "Secretaris",
        role_treasurer: "Penningmeester",
        role_member: "Bestuurslid"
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