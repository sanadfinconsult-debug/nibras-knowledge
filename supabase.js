// إعداد الاتصال بقاعدة بيانات نبراس المعرفة

const SUPABASE_URL = "https://ktmluskeypfhkqygpvrg.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_2ytpendmaJbXeS4U_NqT4Q_1IepZK8E";

// إنشاء الاتصال
const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

// إتاحته لباقي ملفات لوحة الإدارة
window.db = db;
