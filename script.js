// MULTI-LANGUAGE TIZIMI
const languages = {
    uz: {
        logo: "Fizika Dunyosi", classes: "Sinflar", books: "Kutubxona", quiz: "DTM Quiz", science: "Ilmiy Ishlar",
        heroTitle: "DTM Imtihonlariga Mukammal Tayyorgarlik",
        heroDesc: "7-sinfdan 11-sinfgacha bo'lgan fizika darsliklari, testlar va elektron kitoblar platformasi.",
        heroBtn: "Testni Boshlash", tClasses: "Maktab Darsliklari va Video Darslar", tBooks: "Elektron Kitoblar (PDF)",
        tQuiz: "DTM Darajasidagi Onlayn Quiz", tScience: "Ilmiy Tadqiqotlar va Yangiliklar",
        setT: "Sayt Sozlamalari", setTheme: "Mavzu (Theme):", setFont: "Shrift o'lchami:"
    },
    ru: {
        logo: "Мир Физики", classes: "Классы", books: "Библиотека", quiz: "Квиз ДТМ", science: "Наука",
        heroTitle: "Идеальная подготовка к экзаменам DTM",
        heroDesc: "Платформа учебников физики, тестов и электронных книг с 7 по 11 классы.",
        heroBtn: "Начать тест", tClasses: "Школьные учебники и видеоуроки", tBooks: "Электронные книги (PDF)",
        tQuiz: "Онлайн-тест уровня DTM", tScience: "Научные исследования и новости",
        setT: "Настройки сайта", setTheme: "Тема (Theme):", setFont: "Размер шрифта:"
    },
    en: {
        logo: "Physics World", classes: "Classes", books: "Library", quiz: "DTM Quiz", science: "Science",
        heroTitle: "Perfect Preparation for DTM Exams",
        heroDesc: "A platform for physics textbooks, tests, and e-books from grades 7 to 11.",
        heroBtn: "Start Quiz", tClasses: "School Textbooks & Video Lessons", tBooks: "E-Books (PDF)",
        tQuiz: "DTM Level Online Quiz", tScience: "Scientific Research & News",
        setT: "Site Settings", setTheme: "Theme:", setFont: "Font Size:"
    }
};

function changeLanguage() {
    const lang = document.getElementById("lang-select").value;
    const t = languages[lang];

    document.getElementById("nav-logo").innerText = t.logo;
    document.getElementById("m-classes").innerText = t.classes;
    document.getElementById("m-books").innerText = t.books;
    document.getElementById("m-quiz").innerText = t.quiz;
    document.getElementById("m-science").innerText = t.science;
    document.getElementById("hero-title").innerText = t.heroTitle;
    document.getElementById("hero-desc").innerText = t.heroDesc;
    document.getElementById("hero-btn").innerText = t.heroBtn;
    document.getElementById("title-classes").innerText = t.tClasses;
    document.getElementById("title-books").innerText = t.tBooks;
    document.getElementById("title-quiz").innerText = t.tQuiz;
    document.getElementById("title-science").innerText = t.tScience;
    document.getElementById("set-title").innerHTML = `<i class="fa-solid fa-sliders"></i> ${t.setT}`;
    document.getElementById("set-theme").innerText = t.setTheme;
    document.getElementById("set-font").innerText = t.setFont;
}

// SOZLAMALAR PANELINI BOSHQARISH
function toggleSettingsModal() {
    const modal = document.getElementById("settings-modal");
    modal.style.display = modal.style.display === "flex" ? "none" : "flex";
}

function setTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
}

function setFontSize(size) {
    document.body.classList.remove('font-small', 'font-normal', 'font-large');
    document.body.classList.add(`font-${size}`);
}

// TAYYOR DTM FIZIKA TESTLARI
const quizData = [
    {
        question: "1. Poyezd 72 km/soat tezlik bilan harakatlanmoqda. Uning tezligini m/s da ifodalang.",
        options: ["10 m/s", "15 m/s", "20 m/s", "25 m/s"],
        correct: 2
    },
    {
        question: "2. Nyutonning ikkinchi qonuni ifodasi qaysi javobda to'g'ri ko'rsatilgan?",
        options: ["F = m * a", "F = G * (m1*m2)/r²", "E = m * c²", "P = m * v"],
        correct: 0
    },
    {
        question: "3. Matematik mayatnikning tebranish davri formulasini aniqlang.",
        options: ["T = 2π * √(m/k)", "T = 2π * √(g/l)", "T = 2π * √(l/g)", "T = 1/ν"],
        correct: 2
    },
    {
        question: "4. Sharl-Gay Lyussak qonuniga ko'ra, qaysi parametr o'zgarmas (izoxorik jarayon) bo'ladi?",
        options: ["Bosim (P = const)", "Hajm (V = const)", "Temperatura (T = const)", "Massa o'zgaradi"],
        correct: 1
    },
    {
        question: "5. Zaryadlangan zarrachaga magnit maydon tomonidan ta'sir etuvchi kuch qanday nomlanadi?",
        options: ["Kulon kuchi", "Amper kuchi", "Lorens kuchi", "Arximed kuchi"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuiz() {
    const currentQuiz = quizData[currentQuestion];
    document.getElementById("question-text").innerText = currentQuiz.question;
    
    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";
    
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.classList.add("option-btn");
        button.innerText = option;
        button.onclick = () => selectOption(index);
        optionsContainer.appendChild(button);
    });
    document.getElementById("next-btn").style.display = "none";
}

function selectOption(index) {
    const currentQuiz = quizData[currentQuestion];
    const buttons = document.querySelectorAll(".option-btn");
    
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === currentQuiz.correct) {
            btn.style.backgroundColor = "#10b981"; // Yashil
            btn.style.color = "#fff";
        } else if (i === index) {
            btn.style.backgroundColor = "#ef4444"; // Qizil
            btn.style.color = "#fff";
        }
    });

    if (index === currentQuiz.correct) { score++; }
    document.getElementById("next-btn").style.display = "block";
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuiz();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById("quiz-container").style.display = "none";
    document.getElementById("result-container").style.display = "block";
    document.getElementById("result-score").innerText = `Siz ${quizData.length} ta DTM savolidan ${score} tasiga to'g'ri javob berdingiz.`;
}

function restartQuiz() {
    currentQuestion = 0; score = 0;
    document.getElementById("quiz-container").style.display = "block";
    document.getElementById("result-container").style.display = "none";
    loadQuiz();
}

window.onload = () => { loadQuiz(); };