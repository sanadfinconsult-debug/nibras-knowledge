// ==========================================
// NMSC - Main Website Script
// ==========================================

const body = document.body;
const themeBtn = document.getElementById("themeBtn");
const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("navLinks");

// اللغة والثيم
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

    loadServices();
    loadArticles();
    loadProjects();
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

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// الاتصال بقاعدة البيانات
// ==========================================

function getDatabase() {
    if (!window.db) {
        console.error("Supabase connection is not available.");
        return null;
    }

    return window.db;
}

function currentLanguage() {
    return document.documentElement.lang || "ar";
}

// ==========================================
// الخدمات
// ==========================================

async function loadServices() {
    const container = document.getElementById("dynamicServices");

    if (!container) return;

    const db = getDatabase();

    if (!db) {
        container.textContent = "تعذر الاتصال بقاعدة البيانات.";
        return;
    }

    container.innerHTML = "<p>جاري تحميل الخدمات...</p>";

    const { data, error } = await db
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

    if (error) {
        console.error("Services error:", error);
        container.textContent = "تعذر تحميل الخدمات حالياً.";
        return;
    }

    container.innerHTML = "";

    if (!data || data.length === 0) {
        container.textContent = "لا توجد خدمات متاحة حالياً.";
        return;
    }

    const lang = currentLanguage();

    data.forEach(service => {
        const card = document.createElement("article");
        card.className = "card dynamic-card";

        const icon = document.createElement("div");
        icon.className = "icon";
        icon.textContent = service.icon || "💼";

        const title = document.createElement("h3");
        title.textContent =
            lang === "en" && service.title_en
                ? service.title_en
                : service.title_ar;

        const description = document.createElement("p");
        description.textContent =
            lang === "en" && service.description_en
                ? service.description_en
                : service.description_ar || "";

        card.append(icon, title, description);
        container.appendChild(card);
    });

    updateServiceSelect(data);
}

// ==========================================
// قائمة الخدمات في نموذج الطلب
// ==========================================

function updateServiceSelect(services) {
    const select = document.getElementById("requestService");

    if (!select) return;

    const lang = currentLanguage();

    select.innerHTML = "";

    const firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent =
        lang === "en" ? "Choose a service" : "اختر الخدمة";

    select.appendChild(firstOption);

    services.forEach(service => {
        const option = document.createElement("option");

        option.value = service.id;
        option.textContent =
            lang === "en" && service.title_en
                ? service.title_en
                : service.title_ar;

        select.appendChild(option);
    });
}

// ==========================================
// المقالات المنشورة
// ==========================================

async function loadArticles() {
    const container = document.getElementById("dynamicArticles");

    if (!container) return;

    const db = getDatabase();

    if (!db) return;

    container.innerHTML = "<p>جاري تحميل المقالات...</p>";

    const { data, error } = await db
        .from("articles")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Articles error:", error);
        container.textContent = "تعذر تحميل المقالات حالياً.";
        return;
    }

    container.innerHTML = "";

    if (!data || data.length === 0) {
        container.textContent = "لا توجد مقالات منشورة حالياً.";
        return;
    }

    const lang = currentLanguage();

    data.forEach(article => {
        const card = document.createElement("article");
        card.className = "card dynamic-card";

        if (article.image_url) {
            const img = document.createElement("img");
            img.src = article.image_url;
            img.alt = "";
            img.loading = "lazy";
            img.className = "dynamic-image";
            card.appendChild(img);
        }

        const category = document.createElement("span");
        category.className = "dynamic-category";
        category.textContent = article.category || "NMSC";

        const title = document.createElement("h3");
        title.textContent =
            lang === "en" && article.title_en
                ? article.title_en
                : article.title_ar;

        const content = document.createElement("p");
        content.textContent =
            lang === "en" && article.content_en
                ? article.content_en
                : article.content_ar || "";

        card.append(category, title, content);
        container.appendChild(card);
    });
}

// ==========================================
// المشاريع والأعمال
// ==========================================

async function loadProjects() {
    const container = document.getElementById("dynamicProjects");

    if (!container) return;

    const db = getDatabase();

    if (!db) return;

    container.innerHTML = "<p>جاري تحميل المشاريع...</p>";

    const { data, error } = await db
        .from("portfolio")
        .select("*")
        .eq("is_visible", true)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Projects error:", error);
        container.textContent = "تعذر تحميل المشاريع حالياً.";
        return;
    }

    container.innerHTML = "";

    if (!data || data.length === 0) {
        container.textContent = "لا توجد مشاريع معروضة حالياً.";
        return;
    }

    data.forEach(project => {
        const card = document.createElement("article");
        card.className = "card dynamic-card";

        if (project.image_url) {
            const img = document.createElement("img");
            img.src = project.image_url;
            img.alt = "";
            img.loading = "lazy";
            img.className = "dynamic-image";
            card.appendChild(img);
        }

        const title = document.createElement("h3");
        title.textContent = project.title_ar || "";

        const description = document.createElement("p");
        description.textContent = project.description_ar || "";

        card.append(title, description);

        if (project.project_url) {
            const link = document.createElement("a");
            link.href = project.project_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "btn gold";
            link.textContent = "عرض المشروع";
            card.appendChild(link);
        }

        container.appendChild(card);
    });
}

// ==========================================
// إرسال طلب خدمة
// ==========================================

const requestForm = document.getElementById("serviceRequestForm");

if (requestForm) {
    requestForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const db = getDatabase();

        if (!db) {
            alert("تعذر الاتصال بالخادم.");
            return;
        }

        const submitButton = requestForm.querySelector(
            'button[type="submit"]'
        );

        const message = document.getElementById("requestMessage");

        const formData = new FormData(requestForm);

        const clientName = String(formData.get("client_name") || "").trim();
        const phone = String(formData.get("phone") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const serviceId = formData.get("service_id");
        const details = String(formData.get("details") || "").trim();

        if (!clientName || !phone) {
            if (message) {
                message.textContent = "يرجى إدخال الاسم ورقم الهاتف.";
            }
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "جاري الإرسال...";

        const { error } = await db
            .from("service_requests")
            .insert({
                client_name: clientName,
                phone: phone,
                email: email || null,
                service_id: serviceId ? Number(serviceId) : null,
                details: details,
                status: "pending"
            });

        submitButton.disabled = false;
        submitButton.textContent =
            currentLanguage() === "en" ? "Send Request" : "إرسال الطلب";

        if (error) {
            console.error("Request error:", error);

            if (message) {
                message.textContent =
                    "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.";
            }

            return;
        }

        requestForm.reset();

        if (message) {
            message.textContent =
                currentLanguage() === "en"
                    ? "Your request has been sent successfully."
                    : "تم إرسال طلبك بنجاح، وسنتواصل معك قريباً.";
        }
    });
}

// ==========================================
// تشغيل الموقع
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    loadServices();
    loadArticles();
    loadProjects();
});
