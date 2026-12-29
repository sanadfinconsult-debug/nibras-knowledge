
// ==========================================
// NMSC - Main Website Script
// Nibras Al-Maarifa for Studies and Consulting
// ==========================================

const body = document.body;
const themeBtn = document.getElementById("themeBtn");
const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("navLinks");

// ==========================================
// الخدمات
// ==========================================

const servicesList = [
  {
    value: "خدمات التحليل الإحصائي",
    ar: "خدمات التحليل الإحصائي",
    en: "Statistical Analysis Services"
  },
  {
    value: "خدمات البحث العلمي",
    ar: "خدمات البحث العلمي",
    en: "Scientific Research Services"
  },
  {
    value: "خدمات تطوير المؤسسات",
    ar: "خدمات تطوير المؤسسات",
    en: "Institutional Development Services"
  },
  {
    value: "خدمات إدارة المشاريع",
    ar: "خدمات إدارة المشاريع",
    en: "Project Management Services"
  },
  {
    value: "خدمة أخرى",
    ar: "خدمة أخرى",
    en: "Other Service"
  }
];

// ==========================================
// الوضع الليلي
// ==========================================

function setTheme(mode) {
  const isDark = mode === "dark";

  body.classList.toggle("dark", isDark);

  if (themeBtn) {
    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeBtn.title = isDark
      ? "الوضع النهاري"
      : "الوضع الليلي";
  }

  try {
    localStorage.setItem("nmsc-theme", isDark ? "dark" : "light");
  } catch (error) {
    console.warn("Theme preference could not be saved.");
  }
}

// ==========================================
// قائمة الخدمات حسب اللغة
// ==========================================

function updateServiceOptions(lang) {
  const select = document.getElementById("requestService");

  if (!select) return;

  const selectedValue = select.value;

  select.innerHTML = "";

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent =
    lang === "en" ? "Choose a service" : "اختر الخدمة";

  select.appendChild(placeholder);

  servicesList.forEach(service => {
    const option = document.createElement("option");

    option.value = service.value;
    option.textContent = service[lang];

    select.appendChild(option);
  });

  // الاحتفاظ بالخدمة المختارة عند تبديل اللغة
  select.value = selectedValue;
}

// ==========================================
// تحديث الحقول والـ placeholders
// ==========================================

function updatePlaceholders(lang) {
  document.querySelectorAll("[data-placeholder-ar][data-placeholder-en]")
    .forEach(element => {
      element.placeholder = element.dataset[
        lang === "en" ? "placeholderEn" : "placeholderAr"
      ];
    });
}

// ==========================================
// تغيير اللغة
// ==========================================

function setLanguage(lang) {
  const currentLang = lang === "en" ? "en" : "ar";

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  // تحديث النصوص التي تحتوي على ترجمة
  document.querySelectorAll("[data-ar][data-en]").forEach(element => {
    const translation = currentLang === "en"
      ? element.dataset.en
      : element.dataset.ar;

    if (translation !== undefined) {
      element.innerHTML = translation;
    }
  });

  // زر اللغة
  if (langBtn) {
    langBtn.textContent = currentLang === "ar" ? "EN" : "ع";
    langBtn.setAttribute(
      "aria-label",
      currentLang === "ar" ? "Switch to English" : "التبديل إلى العربية"
    );
  }

  updateServiceOptions(currentLang);
  updatePlaceholders(currentLang);
  updateOtherServiceField();
  updateRequestMessageLanguage(currentLang);

  try {
    localStorage.setItem("nmsc-language", currentLang);
  } catch (error) {
    console.warn("Language preference could not be saved.");
  }
}

// ==========================================
// حقل الخدمة الأخرى
// ==========================================

const serviceSelect = document.getElementById("requestService");
const otherServiceBox = document.getElementById("otherServiceBox");
const otherServiceInput = document.getElementById("otherService");

function updateOtherServiceField() {
  if (!serviceSelect || !otherServiceBox || !otherServiceInput) {
    return;
  }

  const isOther = serviceSelect.value === "خدمة أخرى";

  otherServiceBox.hidden = !isOther;
  otherServiceInput.required = isOther;

  if (!isOther) {
    otherServiceInput.value = "";
  }
}

if (serviceSelect) {
  serviceSelect.addEventListener("change", updateOtherServiceField);
}

// ==========================================
// رسالة حالة الطلب
// ==========================================

function updateRequestMessageLanguage(lang) {
  const messageElement = document.getElementById("requestMessage");

  if (!messageElement) return;

  // لا نمسح رسالة الحالة عند تبديل اللغة إذا كانت فارغة
  if (!messageElement.dataset.messageType) return;

  const type = messageElement.dataset.messageType;

  if (type === "ready") {
    messageElement.textContent = lang === "en"
      ? "Your request is ready. Please send the message through WhatsApp to complete your request."
      : "تم تجهيز طلبك. أرسل الرسالة من واتساب لإتمام الطلب.";
  }
}

// ==========================================
// القائمة الرئيسية على الهاتف
// ==========================================

function closeMenu() {
  if (!nav || !menuBtn) return;

  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.textContent = "☰";
}

function toggleMenu() {
  if (!nav || !menuBtn) return;

  const isOpen = nav.classList.toggle("open");

  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.textContent = isOpen ? "✕" : "☰";
}

if (menuBtn && nav) {
  menuBtn.addEventListener("click", toggleMenu);

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // إغلاق القائمة عند الضغط خارجها
  document.addEventListener("click", event => {
    const clickedInsideNav = nav.contains(event.target);
    const clickedMenuButton = menuBtn.contains(event.target);

    if (!clickedInsideNav && !clickedMenuButton) {
      closeMenu();
    }
  });

  // إغلاق القائمة بزر Escape
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // إغلاق القائمة عند الانتقال إلى شاشة الكمبيوتر
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });
}

// ==========================================
// أزرار اللغة والثيم
// ==========================================

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const nextMode = body.classList.contains("dark")
      ? "light"
      : "dark";

    setTheme(nextMode);
  });
}

if (langBtn) {
  langBtn.addEventListener("click", () => {
    const nextLanguage =
      document.documentElement.lang === "ar" ? "en" : "ar";

    setLanguage(nextLanguage);
  });
}

// ==========================================
// تهيئة الموقع
// ==========================================

let savedTheme = "light";
let savedLanguage = "ar";

try {
  savedTheme = localStorage.getItem("nmsc-theme") || "light";
  savedLanguage = localStorage.getItem("nmsc-language") || "ar";
} catch (error) {
  console.warn("Saved preferences could not be loaded.");
}

setTheme(savedTheme);
setLanguage(savedLanguage);

// السنة في التذييل
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = "2027";
}

// ==========================================
// إرسال الطلب عبر واتساب
// ==========================================

const requestForm = document.getElementById("serviceRequestForm");

if (requestForm) {
  requestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const lang = document.documentElement.lang || "ar";
    const messageElement = document.getElementById("requestMessage");

    // التحقق من الحقول المطلوبة
    if (!requestForm.checkValidity()) {
      requestForm.reportValidity();
      return;
    }

    const clientName =
      document.getElementById("clientName").value.trim();

    const phone =
      document.getElementById("clientPhone").value.trim();

    const email =
      document.getElementById("clientEmail").value.trim();

    const selectedService =
      document.getElementById("requestService").value;

    const details =
      document.getElementById("requestDetails").value.trim();

    let serviceName = selectedService;

    // التحقق من الخدمة الأخرى
    if (selectedService === "خدمة أخرى") {
      const otherService =
        document.getElementById("otherService").value.trim();

      if (!otherService) {
        document.getElementById("otherService").reportValidity();
        return;
      }

      serviceName = otherService;
    }

    let message;

    if (lang === "en") {
      const translatedService = servicesList.find(
        service => service.value === selectedService
      );

      if (selectedService !== "خدمة أخرى" && translatedService) {
        serviceName = translatedService.en;
      }

      message =
`New Service Request - Nibras Al-Maarifa (NMSC)

Client Name: ${clientName}
Phone Number: ${phone}
Email: ${email || "Not provided"}
Requested Service: ${serviceName}

Request Details:
${details || "No additional details"}

Sent via NMSC Website.`;

    } else {
      message =
`طلب خدمة جديد - نبراس المعرفة (NMSC)

الاسم الكامل: ${clientName}
رقم الهاتف: ${phone}
البريد الإلكتروني: ${email || "غير محدد"}
الخدمة المطلوبة: ${serviceName}

تفاصيل الطلب:
${details || "لا توجد تفاصيل إضافية"}

تم إرسال الطلب عبر موقع نبراس المعرفة.`;
    }

    // رقم واتساب الحالي - لم يتم تغييره
    const whatsappNumber = "970599811074";

    const whatsappURL =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(message);

    // إظهار رسالة توضيحية للمستخدم
    if (messageElement) {
      messageElement.dataset.messageType = "ready";
      messageElement.textContent = lang === "en"
        ? "Your request is ready. Please send the message through WhatsApp to complete your request."
        : "تم تجهيز طلبك. أرسل الرسالة من واتساب لإتمام الطلب.";
    }

    // فتح واتساب
    const whatsappWindow = window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    // إذا منع المتصفح فتح النافذة، نعرض الرابط للمستخدم
    if (!whatsappWindow && messageElement) {
      messageElement.textContent = lang === "en"
        ? "Your browser blocked the WhatsApp window. Please allow pop-ups and try again."
        : "المتصفح منع فتح واتساب. اسمح بالنوافذ المنبثقة ثم حاول مرة أخرى.";
    }
  });
}

// ==========================================
// نهاية الملف
// ==========================================
