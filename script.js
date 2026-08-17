const courseData = {
  "Noorani Qaida": {
    desc: "Build the foundation for accurate Arabic and Quran reading step by step.",
    modules: ["Arabic letters", "Harakaat", "Joining letters", "Basic reading practice", "Revision exercises"]
  },
  "Tajweed": {
    desc: "Learn core Tajweed rules with guided pronunciation and practical recitation.",
    modules: ["Introduction to Tajweed", "Makharij al-Huruf", "Noon Saakinah & Tanween", "Meem Saakinah", "Madd", "Qalqalah", "Practical recitation"]
  },
  "Amma Para": {
    desc: "Structured Quran reading, revision and memorisation support.",
    modules: ["Reading preparation", "Surah practice", "Pronunciation", "Revision", "Memorisation support"]
  },
  "Hadees": {
    desc: "Selected hadith learning with meanings, vocabulary and reflection.",
    modules: ["Introduction", "Selected hadith", "Vocabulary", "Meaning", "Reflection & revision"]
  },
  "Names of Allah": {
    desc: "Learn the beautiful names of Allah, meanings and memorisation.",
    modules: ["Names & meanings", "Pronunciation", "Memorisation", "Reflection", "Revision"]
  },
  "Arabic": {
    desc: "Develop Arabic reading, writing, vocabulary, grammar and conversation skills.",
    modules: ["Alphabet & reading", "Vocabulary", "Greetings", "Numbers", "Basic grammar", "Writing", "Conversation"]
  },
  "Dua": {
    desc: "Learn important daily duas with meanings and memorisation support.",
    modules: ["Morning & evening", "Eating & drinking", "Sleeping & waking", "Home & travel", "Learning & revision"]
  },
  "Seerat": {
    desc: "A structured introduction to the life and teachings of Prophet Muhammad ﷺ.",
    modules: ["Early life", "Prophethood", "Makkah period", "Madinah period", "Character & lessons", "Revision"]
  },
  "Usulus Salasa": {
    desc: "Progressive study of foundational Islamic principles.",
    modules: ["Course introduction", "Foundational questions", "Core concepts", "Study & reflection", "Revision"]
  },
  "Fiqh": {
    desc: "Age-appropriate, structured Islamic jurisprudence learning.",
    modules: ["Introduction", "Purification", "Prayer", "Daily practice", "Questions & revision"]
  },
  "Tawheed": {
    desc: "Structured foundational learning about Tawheed.",
    modules: ["Introduction", "Core terminology", "Foundational concepts", "Examples", "Revision"]
  },
  "Hisnul Muslim": {
    desc: "Learn and memorise selected duas using authorised reference material.",
    modules: ["Daily remembrance", "Morning & evening", "Travel & home", "Protection", "Revision"]
  }
};

const modal = document.getElementById("courseModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const moduleList = document.getElementById("moduleList");

document.querySelectorAll(".course-open").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.course;
    const data = courseData[name];
    modalTitle.textContent = name;
    modalDescription.textContent = data.desc;
    moduleList.innerHTML = data.modules.map((m, i) =>
      `<div class="module"><strong>Module ${i + 1} — ${m}</strong><small>Study material • Practice • Homework • Feedback</small></div>`
    ).join("");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

const search = document.getElementById("courseSearch");
const emptyState = document.getElementById("emptyState");
search.addEventListener("input", () => {
  const q = search.value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll(".course-card").forEach(card => {
    const match = card.dataset.search.includes(q);
    card.style.display = match ? "" : "none";
    if (match) visible++;
  });
  emptyState.style.display = visible ? "none" : "block";
});

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("open"));
mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mobileMenu.classList.remove("open")));

function demoMessage(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message + " — connect your real files/backend here later.";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}
window.demoMessage = demoMessage;

document.getElementById("joinClass").addEventListener("click", () => {
  demoMessage("Class link");
});

document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = new FormData(e.target);
  const subject = encodeURIComponent(`Urwatulwusqa enquiry — ${form.get("course")}`);
  const body = encodeURIComponent(
    `Name: ${form.get("name")}\nEmail: ${form.get("email")}\nCourse: ${form.get("course")}\n\n${form.get("message")}`
  );
  window.location.href = `mailto:uwusqa178@gmail.com?subject=${subject}&body=${body}`;
});

const translations = {
  en: {
    "nav.home": "Home", "nav.courses": "Courses", "nav.classes": "Classes",
    "nav.materials": "Study Material", "nav.about": "About", "nav.contact": "Contact",
    "nav.login": "Login", "hero.eyebrow": "ONLINE ARABIC & ISLAMIC STUDIES ACADEMY",
    "hero.description": "Structured online learning in Arabic, Quranic reading, Tajweed and Islamic studies — designed for children, families and learners of all levels.",
    "hero.enquire": "Enquire About Classes", "hero.explore": "Explore Courses",
    "courses.title": "Our Courses", "courses.subtitle": "Lessons, study material, practice, homework and progress — all in one place."
  },
  ur: {
    "nav.home": "ہوم", "nav.courses": "کورسز", "nav.classes": "کلاسز",
    "nav.materials": "مطالعہ کا مواد", "nav.about": "تعارف", "nav.contact": "رابطہ",
    "nav.login": "لاگ اِن", "hero.eyebrow": "آن لائن عربی اور اسلامی علوم اکیڈمی",
    "hero.description": "عربی، قرآن پڑھنے، تجوید اور اسلامی علوم کی مرحلہ وار آن لائن تعلیم — بچوں، خاندانوں اور ہر سطح کے طلبہ کے لیے۔",
    "hero.enquire": "کلاسز کے بارے میں معلومات", "hero.explore": "کورسز دیکھیں",
    "courses.title": "ہمارے کورسز", "courses.subtitle": "سبق، مطالعاتی مواد، مشق، ہوم ورک اور پیش رفت — سب ایک جگہ۔"
  },
  hi: {
    "nav.home": "Home", "nav.courses": "Courses", "nav.classes": "Classes",
    "nav.materials": "Study Material", "nav.about": "About", "nav.contact": "Contact",
    "nav.login": "Login", "hero.eyebrow": "ONLINE ARABIC & ISLAMIC STUDIES ACADEMY",
    "hero.description": "Arabic, Quran reading, Tajweed aur Islamic Studies ki structured online learning — bachchon, families aur har level ke learners ke liye.",
    "hero.enquire": "Classes ke baare mein poochhein", "hero.explore": "Courses dekhein",
    "courses.title": "Hamare Courses", "courses.subtitle": "Lessons, study material, practice, homework aur progress — sab ek jagah."
  }
};

document.getElementById("languageSelect").addEventListener("change", e => {
  const lang = e.target.value;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.documentElement.lang = lang === "ur" ? "ur" : "en";
  document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  demoMessage(lang === "ur" ? "Urdu mode enabled" : lang === "hi" ? "Hinglish mode enabled" : "English mode enabled");
});
