# 🐍 Snake Game - لعبة الثعبان

لعبة Snake كلاسيكية مع مميزات حديثة وتصميم جميل!

![Snake Game](https://img.shields.io/badge/Game-Snake-green?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 🎮 المميزات

### اللعبة الأساسية
- 🐍 الثعبان يتحرك بسلاسة
- 🍎 أكل التفاح لزيادة الطول
- 💀 Game Over عند ضرب الحائط أو نفسك
- 🏆 نظام النقاط مع High Score
- ✨ Animations جميلة وسلسة

### ⚙️ الإعدادات المتقدمة

#### 🎮 أنظمة التحكم (للكمبيوتر)
- **Arrow Keys** - الأسهم (↑ ↓ ← →)
- **WASD** - W A S D
- **ZQSD** - Z Q S D (للوحة المفاتيح الفرنسية)
- **IJKL** - I J K L
- **Numpad** - 8 4 5 6

#### 🎨 Themes
- 🟣 **Classic** - البنفسجي الكلاسيكي
- 🔵 **Ocean** - الأزرق المحيطي
- 🟠 **Sunset** - البرتقالي الغروبي
- 🟢 **Forest** - الأخضر الغابي

#### ⚡ سرعة اللعبة
- 🐢 **Slow** - بطيء (للمبتدئين)
- 🚶 **Normal** - عادي (متوازن)
- 🏃 **Fast** - سريع (للمحترفين)

### 📱 Responsive Design
- ✅ يعمل على جميع الأجهزة (PC, Tablet, Mobile)
- ✅ Swipe controls للموبايل
- ✅ أزرار تحكم مرئية للموبايل
- ✅ تصميم مُحسّن للشاشات الصغيرة
- ✅ إخفاء خيارات الكيبورد تلقائياً في الموبايل

### 💾 حفظ البيانات
- 💿 حفظ High Score تلقائياً
- 💿 حفظ الإعدادات (التحكم، الثيم، السرعة)
- 💿 استخدام localStorage للحفظ المحلي

## 🚀 كيفية التشغيل

### الطريقة الأولى (مباشرة)
1. افتح ملف `index.html` في المتصفح
2. ابدأ اللعب!

### الطريقة الثانية (Local Server)
```bash
# باستخدام Python
python -m http.server 8000

# أو باستخدام Node.js
npx http-server
```

ثم افتح المتصفح على: `http://localhost:8000`

## 🎯 كيفية اللعب

### 💻 على الكمبيوتر
1. اضغط **"Start Game"**
2. استخدم **الأسهم** (أو WASD/ZQSD حسب الإعدادات)
3. اجمع التفاح 🍎 لزيادة النقاط
4. تجنب الحيطان والاصطدام بنفسك!
5. اضغط **⚙️** لفتح الإعدادات

### 📱 على الموبايل
1. اضغط **"Start Game"**
2. **اسحب** على الشاشة للتحرك (Swipe)
3. أو استخدم **الأزرار** المرئية
4. اضغط **⚙️** لتغيير الثيم والسرعة

## 📂 هيكل المشروع

```
Snake/
│
├── index.html          # الملف الرئيسي
├── styles.css          # التصميم والأنماط
├── game.js            # منطق اللعبة
├── favicon.ico        # أيقونة الموقع
└── README.md          # هذا الملف
```

## 🛠️ التقنيات المستخدمة

- **HTML5** - الهيكل الأساسي
- **CSS3** - التصميم والأنماط
  - Flexbox & Grid
  - Animations & Transitions
  - Media Queries (Responsive)
  - Backdrop Filter
- **JavaScript (Vanilla)** - منطق اللعبة
  - Canvas API
  - LocalStorage API
  - Event Listeners
  - Touch Events

## 🎨 المميزات التقنية

### Animations
- ✨ Fade In/Out
- ✨ Scale In
- ✨ Slide animations
- ✨ Pulse effect
- ✨ Smooth transitions

### Performance
- ⚡ RequestAnimationFrame للرسم السلس
- ⚡ Optimized rendering
- ⚡ Efficient collision detection

### UX/UI
- 🎨 Modern glassmorphism design
- 🎨 Smooth gradients
- 🎨 Interactive buttons
- 🎨 Visual feedback

## 📱 التوافق

### المتصفحات المدعومة
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

### الأجهزة المدعومة
- ✅ Desktop (Windows, Mac, Linux)
- ✅ Tablet (iPad, Android)
- ✅ Mobile (iPhone, Android)

## 🎮 نصائح للعب

1. **للمبتدئين**: ابدأ بالسرعة البطيئة (Slow)
2. **خطط مسبقاً**: فكر في المسار قبل التحرك
3. **استخدم الحواف**: استخدم حواف الشاشة بذكاء
4. **لا تتسرع**: خذ وقتك في التخطيط
5. **تدرب**: كلما لعبت أكثر، كلما تحسنت!

## 📊 نظام النقاط

- 🍎 كل تفاحة = **10 نقاط**
- 🏆 High Score يُحفظ تلقائياً
- 📈 السرعة تزداد تدريجياً مع النقاط

## 🔧 التخصيص

يمكنك تخصيص اللعبة بسهولة:

### تغيير الألوان
عدّل ملف `styles.css`:
```css
/* مثال: تغيير لون الثعبان */
gradient.addColorStop(0, '#00ff88');
gradient.addColorStop(1, '#00cc66');
```

### تغيير السرعة
عدّل ملف `game.js`:
```javascript
const CONFIG = {
    initialSpeed: 150,  // السرعة الابتدائية
    speedIncrease: 5,   // زيادة السرعة
    minSpeed: 50        // أقل سرعة
};
```

## 🐛 المشاكل المعروفة

لا توجد مشاكل معروفة حالياً! 🎉

## 📝 الترخيص

هذا المشروع مفتوح المصدر ومتاح للجميع للاستخدام والتعديل.

## 👨‍💻 المطور

تم تطوير هذه اللعبة باستخدام HTML, CSS, و JavaScript الخالص.

## 🌟 المساهمة

المساهمات مرحب بها! لا تتردد في:
- 🐛 الإبلاغ عن الأخطاء
- 💡 اقتراح مميزات جديدة
- 🔧 تحسين الكود
- 📝 تحسين التوثيق

## 📞 التواصل

إذا كان لديك أي أسئلة أو اقتراحات، لا تتردد في التواصل!

---

**استمتع باللعب! 🐍🎮**

Made with ❤️ and ☕
