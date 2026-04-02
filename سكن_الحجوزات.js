// وظيفة دخول المستخدم
function loginUser() {
    const user = document.getElementById('user-name').value;
    const pass = document.getElementById('user-pass').value;

    if (user !== "" && pass !== "") {
        alert("تم دخول المستخدم بنجاح!");
        window.location.href = 'نظره عامه.html';
    } else {
        alert("يرجى إدخال البيانات");
    }
}

// وظيفة دخول المسؤول
function loginAdmin() {
    const adminPass = document.getElementById('admin-pass').value;
    const correctPass = "000"; // كلمة المرور المطلوبة

    if (adminPass === correctPass) {
        alert("مرحباً أيها المسؤول");
        window.location.href = 'الادمن.html';
    } else {
        document.getElementById('error-msg').style.display = 'block';
    }
}