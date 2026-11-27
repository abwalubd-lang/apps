/*
  قائمة التطبيقات
  ----------------
  لكل تطبيق:
    id       : معرّف فريد بالإنجليزي بدون مسافات
    name     : اسم التطبيق كما يظهر للعميل
    category : التصنيف (لازم يطابق واحد من CATEGORIES تحت)
    image    : مسار صورة الأيقونة داخل مجلد images (PNG أو JPG مربعة، 256×256 أو أكبر)
               لو الصورة غير موجودة يظهر حرف أول اسم التطبيق بدلها.
    note     : سطر قصير اختياري يوضح الميزة
*/

const CATEGORIES = ["تواصل", "ترفيه", "تصوير", "أدوات"];

const APPS = [
  { id: "whatsapp-plus",  name: "واتساب بلس",       category: "تواصل", image: "images/whatsapp-plus.png",  note: "إخفاء الظهور وثيمات" },
  { id: "whatsapp-gold",  name: "واتساب الذهبي",     category: "تواصل", image: "images/whatsapp-gold.png",  note: "حسابين بنفس الجهاز" },
  { id: "telegram-plus",  name: "تيليجرام بلس",      category: "تواصل", image: "images/telegram-plus.png",  note: "تحميل بدون قيود" },
  { id: "snap-plus",      name: "سناب بلس",          category: "تواصل", image: "images/snap-plus.png",      note: "حفظ السنابات" },
  { id: "instagram-plus", name: "انستقرام بلس",      category: "تواصل", image: "images/instagram-plus.png", note: "تحميل الصور والريلز" },
  { id: "x-plus",         name: "إكس بلس",           category: "تواصل", image: "images/x-plus.png",         note: "تحميل المقاطع" },
  { id: "tiktok-plus",    name: "تيك توك بلس",       category: "ترفيه", image: "images/tiktok-plus.png",    note: "بدون علامة مائية" },
  { id: "youtube-plus",   name: "يوتيوب بلس",        category: "ترفيه", image: "images/youtube-plus.png",   note: "تشغيل بالخلفية" },
  { id: "spotify-plus",   name: "سبوتيفاي بلس",      category: "ترفيه", image: "images/spotify-plus.png",   note: "بدون إعلانات" },
  { id: "netflix-lite",   name: "نتفلكس لايت",       category: "ترفيه", image: "images/netflix-lite.png",   note: "" },
  { id: "anghami-plus",   name: "أنغامي بلس",        category: "ترفيه", image: "images/anghami-plus.png",   note: "تحميل الأغاني" },
  { id: "camera-pro",     name: "كاميرا برو",        category: "تصوير", image: "images/camera-pro.png",     note: "تحكم يدوي كامل" },
  { id: "lightroom-plus", name: "لايت روم بلس",      category: "تصوير", image: "images/lightroom-plus.png", note: "كل الفلاتر مفتوحة" },
  { id: "capcut-plus",    name: "كاب كات بلس",       category: "تصوير", image: "images/capcut-plus.png",    note: "تصدير بدون شعار" },
  { id: "picsart-plus",   name: "بيكس آرت بلس",      category: "تصوير", image: "images/picsart-plus.png",   note: "" },
  { id: "vpn-plus",       name: "VPN بلس",           category: "أدوات", image: "images/vpn-plus.png",       note: "" },
  { id: "files-pro",      name: "مدير الملفات",      category: "أدوات", image: "images/files-pro.png",      note: "" },
  { id: "truecaller-plus",name: "تروكولر بلس",       category: "أدوات", image: "images/truecaller-plus.png",note: "معرفة المتصل" },
];

/* إعدادات عامة */
const SETTINGS = {
  storeName: "متجرك",                 // اسم المتجر في أعلى الصفحة
  whatsappNumber: "9665XXXXXXXX",     // رقم الواتساب اللي يوصله اختيار العميل (بدون + أو أصفار بالبداية)
  maxSelection: 0,                    // أقصى عدد تطبيقات يقدر يختارها العميل (0 = بدون حد)
};
