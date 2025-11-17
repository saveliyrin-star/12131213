const inputs = {
    firstName: document.getElementById("firstName"),
    lastName: document.getElementById("lastName"),
    email: document.getElementById("email"),
    password: document.getElementById("password")
};

const submitBtn = document.getElementById("submitBtn");

/* Регулярки */
const nameRegex = /^[A-ZА-ЯІЇЄҐ][A-Za-zА-Яа-яІЇЄієїґҐ']*$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Валідація кожного поля */
function validateName(input) {
    const value = input.value.trim();
    if (!value) return "Поле не може бути порожнім";
    if (!nameRegex.test(value)) return "Починай з великої літери, тільки літери";
    return "";
}

function validateEmail(input) {
    if (!input.value.trim()) return "Поле не може бути порожнім";
    if (!emailRegex.test(input.value)) return "Невірний формат email";
    return "";
}

function validatePassword(input) {
    const value = input.value;

    const rules = {
        r1: value.length >= 8,
        r2: /[A-ZА-ЯІЇЄҐ]/.test(value),
        r3: /[a-zа-яіїєґ]/.test(value),
        r4: /\d/.test(value),
        r5: /[!@#$%^&*]/.test(value)
    };

    // Оновлюємо підказки
    Object.keys(rules).forEach(rule => {
        const li = document.getElementById(rule);
        li.classList.remove("good", "bad");
        li.classList.add(rules[rule] ? "good" : "bad");
    });

    if (Object.values(rules).includes(false))
        return "Пароль не відповідає вимогам";

    return "";
}

/* Відображення помилки */
function showError(input, message) {
    const errorEl = input.parentElement.querySelector(".error");

    if (message) {
        input.classList.add("invalid");
        input.classList.remove("valid");
        errorEl.textContent = message;
    } else {
        input.classList.remove("invalid");
        input.classList.add("valid");
        errorEl.textContent = "";
    }
}

function validateAll() {
    const name1 = validateName(inputs.firstName);
    const name2 = validateName(inputs.lastName);
    const email = validateEmail(inputs.email);
    const pass = validatePassword(inputs.password);

    showError(inputs.firstName, name1);
    showError(inputs.lastName, name2);
    showError(inputs.email, email);
    showError(inputs.password, pass);

    const allValid = !name1 && !name2 && !email && !pass;

    if (allValid) {
        submitBtn.disabled = false;
        submitBtn.classList.add("active");
    } else {
        submitBtn.disabled = true;
        submitBtn.classList.remove("active");
    }
}

/* Жива валідація */
Object.values(inputs).forEach(input => {
    input.addEventListener("input", validateAll);
});

/* Показ пароля */
document.getElementById("showPass").addEventListener("change", e => {
    inputs.password.type = e.target.checked ? "text" : "password";
});

/* Submit */
document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    validateAll();
    alert("Дані успішно відправлено!");
});
