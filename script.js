
// ==========================================
// NMSC - Main Website Script
// ==========================================

const body = document.body;
const themeBtn = document.getElementById("themeBtn");
const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("navLinks");

// ==========================================
// اللغة والثيم
// ==========================================

function setTheme(mode) {
    body.classList.toggle("dark", mode === "dark");

    if (themeBtn) {
        themeBtn.textContent = mode === "dark" ? "☀" : "☾";
    }

    localStorage.setItem("nmsc-theme", mode);
}

function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar][data-en]").forEach(el => {
        el.innerHTML = el.dataset[lang];
    });

    if (langBtn) {
        langBtn.textContent = lang === "ar" ? "EN" : "ع";
    }

    localStorage.setItem("nmsc-language", lang);
    updateServiceOptions(lang);
}

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        setTheme(body.classList.contains("dark") ? "light" : "dark");
    });
}

if (langBtn) {
    langBtn.addEventListener("click", () => {
        setLanguage(
            document.documentElement.lang === "ar" ? "en" : "ar"
        );
    });
}

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => nav.classList.remove("open"));
    });
}

// ==========================================
// تهيئة الموقع
// ==========================================

setTheme(localStorage.getItem("nmsc-theme") || "light");

const savedLanguage = localStorage.getItem("nmsc-language") || "ar";

document.documentElement.lang = savedLanguage;
document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";

document.querySelectorAll("[data-ar][data-en]").forEach(el => {
    el.innerHTML = el.dataset[savedLanguage];
});

if (langBtn) {
    langBtn.textContent = savedLanguage === "ar" ? "EN" : "ع";
}

// السنة
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = "2027";
}

// ==========================================
// قائمة الخدمات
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

    select.value = selectedValue;
}

// ==========================================
// حقل الخدمة الأخرى
// ==========================================

const serviceSelect = document.getElementById("requestService");
const otherServiceBox = document.getElementById("otherServiceBox");
const otherServiceInput = document.getElementById("otherService");

if (serviceSelect && otherServiceBox && otherServiceInput) {

    function toggleOtherService() {
        const isOther = serviceSelect.value === "خدمة أخرى";

        otherServiceBox.hidden = !isOther;
        otherServiceInput.required = isOther;

        if (!isOther) {
            otherServiceInput.value = "";
        }
    }

    serviceSelect.addEventListener("change", toggleOtherService);

    toggleOtherService();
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

        const whatsappNumber = "970599811074";

        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(message);

        // فتح واتساب
        window.open(whatsappURL, "_blank", "noopener,noreferrer");

        if (messageElement) {
            messageElement.textContent =
                lang === "en"
                    ? "Your request is ready. Please send the message through WhatsApp to complete your request."
                    : "تم تجهيز طلبك. أرسل الرسالة من واتساب لإتمام الطلب.";
        }
    });
}

// ==========================================
// نهاية الملف
// ==========================================
