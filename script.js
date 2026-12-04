(function () {
    const body = document.body;
    const themeButton = document.getElementById('toggleButton');
    const langButton = document.getElementById('langToggle');

    const text = {
        en: {
            dark: 'Switch to Dark Mode',
            light: 'Switch to Light Mode',
            langButton: 'Português',
            langLabel: 'Mudar para português',
            title: 'Thales Polidoro (Catripilar): Full-Stack & Blockchain Engineer',
            htmlLang: 'en'
        },
        pt: {
            dark: 'Modo escuro',
            light: 'Modo claro',
            langButton: 'English',
            langLabel: 'Switch to English',
            title: 'Thales Polidoro (Catripilar): Engenheiro Full-Stack e Blockchain',
            htmlLang: 'pt-BR'
        }
    };

    function save(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* armazenamento indisponível */ }
    }

    function load(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    function render() {
        const lang = body.dataset.lang;
        const t = text[lang];
        const dark = body.classList.contains('dark-mode');
        themeButton.textContent = dark ? t.light : t.dark;
        langButton.textContent = t.langButton;
        langButton.setAttribute('aria-label', t.langLabel);
        document.documentElement.lang = t.htmlLang;
        document.title = t.title;
    }

    // Idioma inicial: escolha salva, senão o idioma do navegador (pt-* abre em português)
    const savedLang = load('resume-lang');
    const browserLang = (navigator.language || 'en').toLowerCase();
    body.dataset.lang = savedLang === 'pt' || savedLang === 'en'
        ? savedLang
        : (browserLang.indexOf('pt') === 0 ? 'pt' : 'en');

    if (load('resume-theme') === 'dark') {
        body.classList.add('dark-mode');
    }

    themeButton.addEventListener('click', function () {
        body.classList.toggle('dark-mode');
        save('resume-theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
        render();
    });

    langButton.addEventListener('click', function () {
        body.dataset.lang = body.dataset.lang === 'en' ? 'pt' : 'en';
        save('resume-lang', body.dataset.lang);
        render();
    });

    render();
})();
