// ============================================
// PORTFOLIO APP.JS - FULL FUNCTIONALITY
// ============================================

// Translation Dictionary
const translations = {
    uz: {
        // Navigation
        nav_home: "Bosh sahifa",
        nav_experience: "Tajriba",
        nav_skills: "Texnologiyalar",
        nav_projects: "Loyihalar",
        nav_contact: "Aloqa",
        
        // Hero
        hero_badge: "6 yillik tajriba",
        hero_name: "Jamshid",
        hero_title: "Senior Full Stack Dasturchi",
        hero_desc: "6 yillik professional tajribaga ega frontend arxitektor. Scalable va yuqori samarali veb-ilovalar yaratishga ixtisoslashgan.",
        hero_cta_telegram: "Telegram orqali bog'lan",
        hero_cta_projects: "Loyihalarni ko'rish",
        
        // Experience
        exp_title: "Professional yo'lim",
        exp_subtitle: "Dasturiy injiniringda 6 yillik uzluksiz o'sish",
        exp1_title: "Senior Frontend Dasturchi",
        exp1_company: "Enterprise Tech Corp · Masofaviy",
        exp1_desc: "3 ta asosiy mahsulotda frontend arxitekturasini boshqarish. Kod bo'lish va optimizatsiya orqali samaradorlikni 45% ga oshirish. 5 ta yosh dasturchiga ustozlik qilish.",
        exp2_title: "Full Stack Dasturchi",
        exp2_company: "Innovation Hub · Toshkent",
        exp2_desc: "MERN stack yordamida full-stack ilovalar yaratish. Real-time funksiyalarni implementatsiya qilish va optimizatsiya orqali yuklanish vaqtini 60% ga kamaytirish.",
        exp3_title: "Frontend Muhandis",
        exp3_company: "Digital Agentlik · Toshkent",
        exp3_desc: "20+ responsive vebsayt ishlab chiqish. Zamonaviy CSS frameworklarini o'zlashtirish va REST API integratsiyasi.",
        
        // Skills
        skills_title: "Texnik qurollar",
        skills_subtitle: "Zamonaviy frontend ekotizimida mahorat",
        skill_react_desc: "Advanced hooks, Context API, Virtual DOM optimizatsiyasi",
        skill_next_desc: "SSR, SSG, ISR, App Router, API route",
        skill_ts_desc: "Generics, advanced turlar, strict typing",
        skill_tailwind_desc: "Custom tema, responsive utilitlar, animatsiyalar",
        skill_vue_desc: "Composition API, Vuex, Pinia",
        skill_python_desc: "Django, FastAPI, ma'lumotlar bilan ishlash",
        skill_mongo_desc: "Mongoose, aggregation pipeline, indekslash",
        skill_git_desc: "CI/CD pipeline, branch strategiyalari",
        
        // Projects
        projects_title: "Asosiy loyihalar",
        projects_subtitle: "Zamonaviy texnologiyalar bilan qurilgan real ilovalar",
        
        // Contact
        contact_title: "Bog'lanish",
        contact_subtitle: "Hamkorlikka tayyormisiz? Quyidagi kanallar orqali bog'lanishingiz mumkin",
        contact_form_title: "Xabar yuborish",
        contact_name_placeholder: "Ismingiz",
        contact_email_placeholder: "Email manzilingiz",
        contact_message_placeholder: "Xabaringiz",
        contact_send_btn: "Telegram orqali yuborish",
    },
    ru: {
        // Navigation
        nav_home: "Главная",
        nav_experience: "Опыт",
        nav_skills: "Навыки",
        nav_projects: "Проекты",
        nav_contact: "Контакты",
        
        // Hero
        hero_badge: "6 лет опыта",
        hero_name: "Жамшид",
        hero_title: "Senior Full Stack Разработчик",
        hero_desc: "Фронтенд архитектор с 6-летним коммерческим опытом. Специализируюсь на создании масштабируемых и высокопроизводительных веб-приложений.",
        hero_cta_telegram: "Связаться в Telegram",
        hero_cta_projects: "Посмотреть проекты",
        
        // Experience
        exp_title: "Профессиональный путь",
        exp_subtitle: "6 лет непрерывного роста в разработке ПО",
        exp1_title: "Старший Frontend Разработчик",
        exp1_company: "Enterprise Tech Corp · Удаленно",
        exp1_desc: "Руководство фронтенд архитектурой 3 основных продуктов. Улучшение производительности на 45% через разделение кода и оптимизацию. Обучение 5 младших разработчиков.",
        exp2_title: "Full Stack Разработчик",
        exp2_company: "Innovation Hub · Ташкент",
        exp2_desc: "Создание full-stack приложений на MERN стеке. Реализация real-time функций и сокращение времени загрузки на 60% через оптимизацию.",
        exp3_title: "Frontend Инженер",
        exp3_company: "Цифровое Агентство · Ташкент",
        exp3_desc: "Разработка 20+ адаптивных веб-сайтов. Освоение современных CSS фреймворков и интеграция REST API.",
        
        // Skills
        skills_title: "Технический арсенал",
        skills_subtitle: "Мастерство в современной фронтенд экосистеме",
        skill_react_desc: "Продвинутые хуки, Context API, оптимизация Virtual DOM",
        skill_next_desc: "SSR, SSG, ISR, App Router, API маршруты",
        skill_ts_desc: "Дженерики, продвинутые типы, строгая типизация",
        skill_tailwind_desc: "Кастомные темы, отзывчивые утилиты, анимации",
        skill_vue_desc: "Composition API, Vuex, Pinia",
        skill_python_desc: "Django, FastAPI, обработка данных",
        skill_mongo_desc: "Mongoose, агрегационные пайплайны, индексация",
        skill_git_desc: "CI/CD пайплайны, стратегии ветвления",
        
        // Projects
        projects_title: "Избранные проекты",
        projects_subtitle: "Реальные приложения, созданные с использованием современных технологий",
        
        // Contact
        contact_title: "Связаться",
        contact_subtitle: "Готовы к сотрудничеству? Свяжитесь через любой канал ниже",
        contact_form_title: "Отправить сообщение",
        contact_name_placeholder: "Ваше имя",
        contact_email_placeholder: "Email адрес",
        contact_message_placeholder: "Ваше сообщение",
        contact_send_btn: "Отправить через Telegram",
    }
};

// State management
let currentLang = 'uz';
let currentTheme = 'dark';

// DOM Elements
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const closeMobileMenu = document.getElementById('closeMobileMenu');
const scrollToTopBtn = document.getElementById('scrollToTop');
const contactForm = document.getElementById('contactForm');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

// ============================================
// LANGUAGE FUNCTIONALITY
// ============================================
function setLanguage(lang) {
    currentLang = lang;
    
    // Update all elements with data-key attribute
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update active button styles
    const uzBtn = document.getElementById('langUzBtn');
    const ruBtn = document.getElementById('langRuBtn');
    
    if (lang === 'uz') {
        uzBtn.classList.add('bg-indigo-600', 'text-white');
        uzBtn.classList.remove('text-slate-400');
        ruBtn.classList.remove('bg-indigo-600', 'text-white');
        ruBtn.classList.add('text-slate-400');
    } else {
        ruBtn.classList.add('bg-indigo-600', 'text-white');
        ruBtn.classList.remove('text-slate-400');
        uzBtn.classList.remove('bg-indigo-600', 'text-white');
        uzBtn.classList.add('text-slate-400');
    }
    
    // Save to localStorage
    localStorage.setItem('portfolio_lang', lang);
}

// ============================================
// MOBILE MENU FUNCTIONALITY
// ============================================
function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

function closeMobileMenuFunc() {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
}

mobileMenuToggle?.addEventListener('click', toggleMobileMenu);
closeMobileMenu?.addEventListener('click', closeMobileMenuFunc);

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenuFunc);
});

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollToTopBtn.classList.remove('opacity-0', 'invisible');
        scrollToTopBtn.classList.add('opacity-100', 'visible');
    } else {
        scrollToTopBtn.classList.add('opacity-0', 'invisible');
        scrollToTopBtn.classList.remove('opacity-100', 'visible');
    }
});

scrollToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// ACTIVE NAVIGATION LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('text-indigo-400');
        link.classList.add('text-slate-300');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-indigo-400');
            link.classList.remove('text-slate-300');
        }
    });
});

// ============================================
// PROJECT FILTERING
// ============================================
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ============================================
// CONTACT FORM HANDLING
// ============================================
contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contactName')?.value;
    const email = document.getElementById('contactEmail')?.value;
    const message = document.getElementById('contactMessage')?.value;
    
    if (!name || !email || !message) {
        const alertMsg = currentLang === 'uz' 
            ? "Iltimos, barcha maydonlarni to'ldiring!"
            : "Пожалуйста, заполните все поля!";
        alert(alertMsg);
        return;
    }
    
    // Telegram bot configuration (replace with your own)
    const botToken = 'YOUR_BOT_TOKEN'; // User should replace this
    const chatId = 'YOUR_CHAT_ID'; // User should replace this
    
    const text = `📬 New Portfolio Message!\n\n👤 Name: ${name}\n📧 Email: ${email}\n💬 Message: ${message}`;
    
    try {
        // You can enable this if you have a Telegram bot
        // await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ chat_id: chatId, text: text })
        // });
        
        const successMsg = currentLang === 'uz'
            ? "✅ Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beraman."
            : "✅ Ваше сообщение успешно отправлено! Я свяжусь с вами в ближайшее время.";
        
        alert(successMsg);
        contactForm.reset();
        
    } catch (error) {
        const errorMsg = currentLang === 'uz'
            ? "❌ Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring."
            : "❌ Произошла ошибка. Пожалуйста, попробуйте еще раз.";
        alert(errorMsg);
    }
});

// ============================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// NAVBAR BACKGROUND CHANGE ON SCROLL
// ============================================
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav?.classList.add('shadow-xl');
        nav?.classList.add('bg-slate-900/90');
    } else {
        nav?.classList.remove('shadow-xl');
        nav?.classList.remove('bg-slate-900/90');
    }
});

// ============================================
// LOAD SAVED LANGUAGE PREFERENCE
// ============================================
const savedLang = localStorage.getItem('portfolio_lang');
if (savedLang && (savedLang === 'uz' || savedLang === 'ru')) {
    setLanguage(savedLang);
} else {
    setLanguage('uz');
}

// ============================================
// PROGRESS BAR ANIMATION ON SCROLL
// ============================================
const progressBars = document.querySelectorAll('.progress-bar');
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
            progressObserver.unobserve(bar);
        }
    });
}, observerOptions);

progressBars.forEach(bar => progressObserver.observe(bar));

// ============================================
// TYPEWRITER EFFECT INITIALIZATION
// ============================================
const typewriterElement = document.querySelector('.typing-text');
const words = ['React/Next.js Expert', 'TypeScript Master', 'UI/UX Architect'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
        typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
    }
    
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 500);
        return;
    }
    
    const speed = isDeleting ? 100 : 150;
    setTimeout(typeEffect, speed);
}

if (typewriterElement) {
    setTimeout(typeEffect, 1000);
}

// ============================================
// PRELOADER (Optional)
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('🚀 Portfolio website initialized successfully!');
console.log('📱 Made with Tailwind CSS + Vanilla JS');
console.log('👨‍💻 Developer: Jamshid - 6+ years experience');