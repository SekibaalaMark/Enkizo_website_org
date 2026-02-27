function setLanguage(lang) {
    localStorage.setItem("language", lang);
    applyTranslations(lang);
}

function applyTranslations(lang) {
    const elements = document.querySelectorAll("[data-key]");

    elements.forEach(element => {
        const key = element.getAttribute("data-key");
        element.textContent = translations[lang][key];
    });
}

function detectLanguage() {
    const savedLang = localStorage.getItem("language");

    if (savedLang) {
        return savedLang;
    }

    const browserLang = navigator.language.startsWith("nl") ? "nl" : "en";
    return browserLang;
}

document.addEventListener("DOMContentLoaded", () => {
    const lang = detectLanguage();
    applyTranslations(lang);
});