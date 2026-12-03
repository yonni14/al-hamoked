// ==========================================
// עמוד "מי אנחנו" - לוגיקה עצמאית (בלי main.js)
// שמירת שפה משותפת עם העמוד הראשי דרך אותו מפתח localStorage
// ==========================================

const TEAM_TRANSLATIONS = {
    he: {
        nav_vision: "חזון",
        nav_archive: "ארכיון",
        nav_launch: "האירוע הקרוב",
        nav_future: "במורד הדרך",
        nav_contact: "צרו קשר",
        nav_about: "מי אנחנו",
        about_title: "מי אנחנו",
        about_intro: "השיח הציבורי בישראל הפך לקוטבי ומסוכן: הרשתות החברתיות מעניקות עדיפות לעימותים ולצעקות על פני תבונה ומקצועיות, והדיאלוג הפך לרדוד, ואנשים מכל הצדדים נסוגים לתיבות התהודה שלהם.<br><br>מתוך כך התכנסנו, קבוצת סטודנטים וסטודנטיות, חרדים, דתיים וחילונים, מכל רחבי הארץ, מתוך שכנוע משותף: אם איננו יכולים לדון בסוגיות הליבה שלנו מבלי לסגת לתיבות התהודה, עלינו ליצור במה אחרת.<br><br>הקמנו את \"על המוקד\", פורום ציבורי קבוע בהשראת האוקספורד יוניון. ללא הטיה פוליטית, סדר היום היחיד שלנו הוא החתירה לאמת באמצעות עימות רעיוני ואינטלקטואלי.",
        footer_title: "יש עוד אירועים בקרוב!<br>בואו נהיה בקשר:",
        footer_copyright: "על המוקד © 2026"
    },
    en: {
        nav_vision: "Vision",
        nav_archive: "Archive",
        nav_launch: "Next Event",
        nav_future: "Upcoming",
        nav_contact: "Contact Us",
        nav_about: "Who We Are",
        about_title: "Who We Are",
        about_intro: "Public discourse in Israel has become polarized and dangerous: social networks prioritize confrontations and shouting over wisdom and professionalism, dialogue has become shallow, and people on all sides are retreating into their echo chambers.<br><br>So we came together, a group of students, women and men, ultra-Orthodox, religious and secular, from all over the country, out of a shared conviction: if we cannot discuss our core issues without retreating into echo chambers, we must create a different stage.<br><br>We founded \"The Spotlight\", a permanent public forum inspired by the Oxford Union. With no political bias, our only agenda is the pursuit of truth through intellectual and ideological confrontation.",
        footer_title: "More events coming soon!<br>Let's stay in touch:",
        footer_copyright: "THE SPOTLIGHT © 2026"
    },
    ar: {
        nav_vision: "رؤية",
        nav_archive: "أرشيف",
        nav_launch: "الحدث القادم",
        nav_future: "مستقبلا",
        nav_contact: "اتصل بنا",
        nav_about: "من نحن",
        about_title: "من نحن",
        about_intro: "أصبح الخطاب العام في إسرائيل قطبيًا وخطيرًا: الشبكات الاجتماعية تمنح الأولوية للمواجهات والصراخ على الحكمة والمهنية، وأصبح الحوار سطحيًا، والناس من جميع الأطراف ينسحبون إلى غرف الصدى الخاصة بهم.<br><br>ومن هنا التقينا، مجموعة من الطلاب والطالبات، حريديم ومتدينون وعلمانيون، من جميع أنحاء البلاد، انطلاقًا من قناعة مشتركة: إذا كنا غير قادرين على مناقشة قضايانا الجوهرية دون الانسحاب إلى غرف الصدى، فعلينا أن ننشئ منصة أخرى.<br><br>أقمنا \"في البؤرة\"، منتدى عامًا دائمًا مستوحى من اتحاد أكسفورد. دون انحياز سياسي، جدول أعمالنا الوحيد هو السعي إلى الحقيقة من خلال مواجهة فكرية وعقلية.",
        footer_title: "المزيد من الأحداث قريباً!<br>دعونا نبقى على تواصل:",
        footer_copyright: "في البؤرة © 2026"
    }
};

const TEAM_LANGUAGE_KEY = 'alhamoked.language'; // אותו מפתח כמו main.js
const TEAM_LANGUAGES = Object.keys(TEAM_TRANSLATIONS);
let teamData = null;
let currentLang = 'he';

function readTeamLanguage() {
    try {
        const forced = new URLSearchParams(location.search).get('lang');
        if (TEAM_LANGUAGES.includes(forced)) return forced;
        const saved = localStorage.getItem(TEAM_LANGUAGE_KEY);
        if (TEAM_LANGUAGES.includes(saved)) return saved;
    } catch { }
    const browser = (navigator.language || '').toLowerCase();
    if (browser.startsWith('he') || browser.startsWith('iw')) return 'he';
    if (browser.startsWith('ar')) return 'ar';
    if (browser.startsWith('en')) return 'en';
    return 'he';
}

function initialsOf(name) {
    return name.split(/[\s-]+/).filter(Boolean).slice(0, 2)
        .map(w => Array.from(w)[0]).join('');
}

let entranceObserver = null;
let spotlightObserver = null;

function setupEntrance(cards) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
        cards.forEach(c => c.classList.add('in'));
        return;
    }
    if (entranceObserver) entranceObserver.disconnect();
    entranceObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                entranceObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    cards.forEach(c => entranceObserver.observe(c));
}

// ספוטלייט במובייל: הכרטיס הקרוב למרכז המסך מואר; גם נגיעה מאירה
function setupMobileSpotlight(cards) {
    if (!window.matchMedia('(hover: none)').matches) return;
    cards.forEach(c => {
        c.addEventListener('click', e => {
            if (e.target.closest('a')) return;
            cards.forEach(x => x.classList.remove('spotlit'));
            c.classList.add('spotlit');
        });
    });
    if (!('IntersectionObserver' in window)) return;
    if (spotlightObserver) spotlightObserver.disconnect();
    spotlightObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                cards.forEach(x => x.classList.remove('spotlit'));
                entry.target.classList.add('spotlit');
            }
        });
    }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
    cards.forEach(c => spotlightObserver.observe(c));
}

function renderTeam(lang) {
    const grid = document.getElementById('teamGrid');
    if (!grid || !teamData) return;
    grid.innerHTML = '';
    teamData.members.forEach((member, index) => {
        const name = member.name[lang] || member.name.he;
        const role = member.role ? (member.role[lang] || member.role.he) : '';
        const bio = member.bio ? (member.bio[lang] || member.bio.he) : '';

        const card = document.createElement('div');
        card.className = 'team-card';
        card.style.setProperty('--d', `${index * 90}ms`);

        let photoHtml;
        if (member.photo) {
            photoHtml = `<img class="team-photo" src="${member.photo}" alt="${name}" loading="lazy">`;
        } else {
            photoHtml = `<div class="team-photo team-photo-initials" aria-hidden="true">${initialsOf(name)}</div>`;
        }

        card.innerHTML = `<div class="team-photo-area">` + photoHtml + `</div>` +
            `<div class="team-body">` +
            `<div class="team-line"><span class="team-name"></span>` +
            (bio ? `<span class="team-sep" aria-hidden="true">|</span><span class="team-bio"></span>` : '') +
            `</div>` +
            (role ? `<div class="team-role"></div>` : '') +
            `</div>`;
        card.querySelector('.team-name').textContent = name;
        if (bio) card.querySelector('.team-bio').textContent = bio;
        if (role) card.querySelector('.team-role').textContent = role;
        grid.appendChild(card);
    });

    const cards = Array.from(grid.querySelectorAll('.team-card'));
    setupEntrance(cards);
    setupMobileSpotlight(cards);
}

function applyTeamLanguage(lang, { persist = true } = {}) {
    if (!TEAM_LANGUAGES.includes(lang)) return;
    currentLang = lang;
    if (persist) {
        try { localStorage.setItem(TEAM_LANGUAGE_KEY, lang); } catch { }
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'en') ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TEAM_TRANSLATIONS[lang][key]) el.innerHTML = TEAM_TRANSLATIONS[lang][key];
    });
    document.querySelectorAll('.lang-selector').forEach(s => s.value = lang);
    renderTeam(lang);
}

async function initTeamPage() {
    try {
        const res = await fetch('data/team.json?v=13');
        teamData = await res.json();
    } catch {
        teamData = { members: [] };
    }

    // הצגת קישור "האירוע הקרוב" רק כשיש אירוע קרוב, כמו בעמוד הראשי
    try {
        const eventsRes = await fetch('data/events_he.json');
        const eventsData = await eventsRes.json();
        const events = eventsData.events || eventsData;
        const hasNext = Array.isArray(events) && events.some(e => e.status === 'next');
        if (hasNext) {
            const launchLink = document.getElementById('navLaunchLink');
            if (launchLink) launchLink.style.display = '';
        }
    } catch { }

    applyTeamLanguage(readTeamLanguage(), { persist: false });

    document.querySelectorAll('.lang-selector').forEach(sel => {
        sel.addEventListener('change', e => applyTeamLanguage(e.target.value));
    });

    const hamburgerBtn = document.querySelector('.hamburger');
    const navWrapper = document.querySelector('.header-nav-wrapper');
    if (hamburgerBtn && navWrapper) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navWrapper.classList.toggle('active');
        });
        navWrapper.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navWrapper.classList.remove('active');
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', initTeamPage);
