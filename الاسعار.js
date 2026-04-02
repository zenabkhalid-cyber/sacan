

// 1. التنقل بين التبويبات (نظرة عامة، الأسعار، إلخ)
function changeSection(sectionId, element) {
    // إخفاء كل الأقسام
    document.querySelectorAll('.tab-section').forEach(section => {
        section.classList.remove('active');
    });
    // إزالة التحديد عن الأزرار
    document.querySelectorAll('.tab-item').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // إظهار القسم المطلوب وتفعيل الزر
    document.getElementById(sectionId).class

List.add('active');
    element.classList.add('active');
}

// 2. تعبئة قائمة الـ 15 شخصاً فوراً
window.onload = function() {
    const dropdown = document.getElementById('guest-dropdown');
    for (let i = 1; i <= 15; i++) {
        let opt = document.createElement('option');
        opt.value = i;
        opt.innerHTML = i;
        if(i === 2) opt.selected = true; // الافتراضي 2 كما في الصورة
        dropdown.appendChild(opt);
    }
};

function toggleCalendar(type) {

    console.log("فتح التقويم لـ: " + type);}
    // هنا يتم استدعاء كود التقويم الخاص بكِ
