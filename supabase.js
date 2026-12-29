// إعداد الاتصال بقاعدة بيانات نبراس المعرفة

window.SUPABASE_URL = "https://ktmluskeypfhkqygpvrg.supabase.co";

window.SUPABASE_ANON_KEY = "sb_publishable_2ytpendmaJbXeS4U_NqT4Q_1IepZK8E";

// إنشاء الاتصال دون تعريف متغير عام باسم db
window.db = window.supabase.createClient(
    window.SUPABASE_URL,
    window.SUPABASE_ANON_KEY
);
