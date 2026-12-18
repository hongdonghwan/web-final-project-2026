// 햄버거 메뉴
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
    nav.classList.toggle("active");
});

// 다크모드
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkBtn.textContent = "라이트모드";
    } else {
        darkBtn.textContent = "다크모드";
    }
});

// AOS 라이브러리 실행
if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 800,
        once: true
    });
}

// 문의하기 폼
const form = document.getElementById("contactForm");
const modal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";

        let valid = true;

        // 이름 검사
        if (name === "") {
            nameError.textContent = "이름을 입력해주세요.";
            valid = false;
        }

        // 이메일 검사
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            emailError.textContent = "이메일을 입력해주세요.";
            valid = false;
        } else if (!emailPattern.test(email)) {
            emailError.textContent = "올바른 이메일을 입력해주세요.";
            valid = false;
        }

        // 문의 내용 검사
        if (message === "") {
            messageError.textContent = "문의 내용을 입력해주세요.";
            valid = false;
        }

        // 검사를 통과하면 성공 모달 표시
        if (valid) {
            modal.hidden = false;
            form.reset();
        }
    });

    // 모달 닫기
    closeModal.addEventListener("click", function () {
        modal.hidden = true;
    });
}