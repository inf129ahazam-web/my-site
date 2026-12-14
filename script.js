// ===== 1) قائمة التنقل بالموبايل =====

// نجيب الزر والقائمة من الصفحة عن طريق الـ id
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("main-menu");

// نتأكد أنهم موجودين قبل ما نشتغل عليهم
if (menuBtn && menu) {
  // عند الضغط على الزر
  menuBtn.addEventListener("click", function () {
    // toggle: إذا القائمة مفتوحة تسكرها، وإذا مسكرة تفتحها
    const isOpen = menu.classList.toggle("open");
    // نحدّث aria-expanded حتى قارئ الشاشة يعرف الحالة
    menuBtn.setAttribute("aria-expanded", isOpen);
  });
}

// ===== 2) التحقق من نموذج التواصل =====

const form = document.getElementById("contact-form");
const msgBox = document.getElementById("form-msg");

// نعرض رسالة للمستخدم (نوعها error أو success)
function showMessage(text, type) {
  msgBox.textContent = text;                   // نكتب النص
  msgBox.className = "form-msg " + type;       // نغير الـ class حتى يتغير اللون
}

if (form && msgBox) {
  form.addEventListener("submit", function (event) {
    // نمنع الإرسال الحقيقي للصفحة (ما عدنا سيرفر)
    event.preventDefault();

    // نقرأ القيم ونشيل الفراغات من الأطراف بـ trim
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const subject = form.elements["subject"].value.trim();
    const message = form.elements["message"].value.trim();

    // نمط بسيط للإيميل: شي@شي.شي
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
      showMessage("اكتب اسمك من فضلك.", "error");
    } else if (!emailPattern.test(email)) {
      showMessage("اكتب بريد إلكتروني صحيح، مثل name@example.com", "error");
    } else if (subject === "") {
      showMessage("اكتب موضوع الرسالة.", "error");
    } else if (message.length < 10) {
      showMessage("الرسالة قصيرة، اكتب 10 أحرف على الأقل.", "error");
    } else {
      showMessage("تم استلام رسالتك، شكراً " + name + ".", "success");
      form.reset();                            // نفرغ الحقول
    }
  });
}
