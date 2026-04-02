const proceedBtn = document.getElementById('proceed-btn');

if (proceedBtn) {
    proceedBtn.addEventListener('click', () => {
        // الانتقال لصفحة تسجيل الدخول الجديدة
        window.location.href = 'سكن_الحجوزات.html';
    });
}