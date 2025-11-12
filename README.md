```markdown
# 🎮 Gaming PC ASG - متجر أجهزة الجيمنغ

![Gaming PC ASG](https://img.shields.io/badge/Gaming-PC%20ASG-blue?style=for-the-badge&logo=gamepad)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

موقع متكامل لتسويق وبيع أجهزة الجيمنغ وملحقاتها في المغرب، مصمم بتقنيات حديثة وتجربة مستخدم متميزة.

## ✨ المميزات

### 🎨 تصميم حديث ومتجاوب
- **تصميم عصري** بألوان مخصصة للجيمنغ
- **تصميم متجاوب** يعمل على جميع الأجهزة
- **تحسين الأداء** وسرعة التحميل
- **دعم اللغة العربية** مع اتجاه RTL

### 🛍️ نظام متكامل للمنتجات
- **معارض صور تفاعلية** للمنتجات
- **عد تنازلي** للعروض الخاصة
- **تصفح سهل** وسريع للمنتجات
- **تفاصيل منتج** شاملة

### ⚡ تقنيات متقدمة
- **تنقل سلس** بين الأقسام
- **تحميل كسول** للصور
- **إشعارات تفاعلية**
- **تحسين SEO** لمحركات البحث

## 📁 هيكل الملفات

```
gaming-pc-asg/
├── 📄 index.html              # الصفحة الرئيسية
├── 🎨 css/
│   ├── style.css             # الأنماط الرئيسية
│   └── responsive.css        # إعدادات الاستجابة
├── ⚡ js/
│   ├── main.js               # الوظائف الأساسية
│   ├── gallery.js            # إدارة المعارض
│   └── countdown.js          # نظام العد التنازلي
└── 🖼️ images/                # مجلد الصور
    ├── pcgamer.webp
    ├── 📁 sourie/
    ├── 📁 clavier/
    └── 📁 pcrtx4090/
```

## 🚀 البدء السريع

### المتطلبات الأساسية
- متصفح ويب حديث (Chrome, Firefox, Safari, Edge)
- خادم ويب محلي (مستحسن) أو فتح الملف مباشرة

### خطوات التثبيت

1. **تنزيل الملفات**
   ```bash
   git clone <repository-url>
   cd gaming-pc-asg
   ```

2. **تنظيم المجلدات**
   - أنشئ مجلدات `css`، `js`، `images`
   - ضع كل ملف في مجلده المناسب

3. **إضافة الصور**
   - أضف صور المنتجات في المجلدات المناسبة:
     - `images/sourie/` لصور الماوس
     - `images/clavier/` لصور الكيبورد
     - `images/pcrtx4090/` لصور الكمبيوتر

4. **تشغيل الموقع**
   - افتح `index.html` في المتصفح
   - أو استخدم خادم محلي:
   ```bash
   # باستخدام Python
   python -m http.server 8000
   
   # باستخدام Node.js
   npx serve .
   ```

## 🎯 الأقسام الرئيسية

### 🏠 قسم الهيرو
- عرض رئيسي جذاب
- أزرار call-to-action
- عروض خاصة وصور منتجات

### ⭐ قسم المميزات
- ضمان شامل 3 سنوات
- توصيل سريع مجاني
- دعم فني 24/7
- تقسيط ميسر

### 🛒 قسم المنتجات
- **ماوس جيمنغ محترف** - Logitech G502
- **كيبورد ميكانيكي** - Redragon Kumara
- **كمبيوتر جيمنغ** - RTX 4090 + Intel i9

### ⏰ العد التنازلي
- عرض خاص محدود الوقت
- تحديث مباشر
- إشعارات قبل الانتهاء

### 📞 قسم الاتصال
- أرقام هاتف مباشرة
- رابط واتساب
- وسائل التواصل الاجتماعي

## 🛠️ التقنيات المستخدمة

### Frontend Technologies
- **HTML5** - هيكل الصفحة
- **CSS3** - التنسيق والمظهر
- **JavaScript** - التفاعلية
- **Font Awesome** - الأيقونات
- **Google Fonts** - الخطوط

### CSS Features
- **CSS Grid & Flexbox** - تخطيط متقدم
- **CSS Variables** - متغيرات مخصصة
- **CSS Animations** - حركات وتأثيرات
- **Media Queries** - استجابة للشاشات

### JavaScript Features
- **ES6+ Modules** - تنظيم الكود
- **Intersection Observer** - تحميل كسول
- **Custom Events** - أحداث مخصصة
- **LocalStorage** - حفظ التفضيلات

## 📱 الاستجابة للشاشات

### نقاط التوقف
- **شاشات كبيرة**: 1440px فما فوق
- **أجهزة كمبيوتر**: 1024px - 1439px
- **تابلت**: 768px - 1023px
- **موبايل كبير**: 481px - 767px
- **موبايل صغير**: 480px فما دون

### المميزات المتجاوبة
- قائمة متنقلة
- تخطيط مرن
- أحجام نص متغيرة
- صور متجاوبة

## 🎨 نظام الألوان

```css
:root {
    --primary-dark: #0a0a12;
    --primary-light: #1a1a2e;
    --accent-primary: #00f5d4;
    --accent-secondary: #9b5de5;
    --text-primary: #ffffff;
    --text-secondary: #b8b8d1;
}
```

## ⚡ تحسين الأداء

### تحسين الصور
- استخدام صيغة WebP
- تحميل كسول (Lazy Loading)
- أحجام متعددة للشاشات

### تحسين الكود
- CSS مضغوط ومنظم
- JavaScript معالج للأخطاء
- تحميل غير متزامن

### تحسين SEO
- وصف Meta شامل
- هيكل HTML سليم
- صور مع نصوص بديلة

## 🔧 التخصيص

### تغيير المعلومات
1. **معلومات الاتصال**: في `index.html`
2. **المنتجات**: في قسم المنتجات
3. **الألوان**: في `css/style.css`
4. **التوقيت**: في `js/countdown.js`

### إضافة منتجات جديدة
1. أضف HTML للبطاقة الجديدة
2. أضف الصور في مجلد `images/`
3. عدل JavaScript إذا لزم الأمر

### تغيير العد التنازلي
```javascript
// في js/countdown.js
function calculateCountdownDate() {
    // تغيير عدد الأيام
    newDate.setDate(newDate.getDate() + 5); // 5 أيام
}
```

## 🌐 المتصفحات المدعومة

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile Browsers

## 📞 الدعم والاتصال

### معلومات المتجر
- **الهاتف**: +212 77844-9363
- **البريد**: abdessamadguia11@gmail.com
- **الموقع**: المغرب

### وسائل التواصل
- [Facebook](https://www.facebook.com/share/1A3HitD8RM/)
- [Instagram](https://www.instagram.com/abdeasg?igsh=MWw0NG1rZ3oyeGpmYw==)
- [GitHub](https://github.com/abdessamad159)
- [Khamsat](https://khamsat.com/user/abdessamad_guia)

## 📄 الترخيص

هذا المشروع مخصص للاستخدام الشخصي والتجاري. يمنع إعادة التوزيع دون إذن.

## 🐛 الإبلاغ عن مشاكل

إذا وجدت أي مشاكل، يرجى:
1. فتح Issue في GitHub
2. إرسال بريد إلكتروني
3. الاتصال عبر وسائل التواصل

## ✨ المساهمة

نرحب بالمساهمات لتحسين الموقع:
1. Fork المشروع
2. إنشاء فرع للميزة الجديدة
3. Commit للتغييرات
4. Push إلى الفرع
5. فتح Pull Request

---

**تم التطوير بواسطة ❤️ ABDESSAMAD Guiadiri (https://github.com/abdessamad159)**
