// 1. تحديد الزر وعنصر الـ body من الصفحة
const themeToggleBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;

// 2. إضافة حدث عند الضغط على الزر
themeToggleBtn.addEventListener('click', () => {
    
    // تبديل وجود كلاس light-mode في الـ body (إذا كان موجوداً يحذفه، وإذا لم يكن موجوداً يضيفه)
    bodyElement.classList.toggle('light-mode');
    
    // 3. تغيير النص داخل الزر بناءً على الوضع الحالي
    if (bodyElement.classList.contains('light-mode')) {
        themeToggleBtn.textContent = 'الوضع الداكن';
    } else {
        themeToggleBtn.textContent = 'الوضع الفاتح';
    }
});