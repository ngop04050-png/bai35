"use strict";

const STORAGE_KEY = "bai35.registrations";
const form = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const termsInput = document.querySelector("#terms");
const formMessage = document.querySelector("#form-message");

const fields = [
  { input: nameInput, error: document.querySelector("#name-error") },
  { input: emailInput, error: document.querySelector("#email-error") },
  { input: passwordInput, error: document.querySelector("#password-error") },
];
const termsError = document.querySelector("#terms-error");

function showFieldError(input, errorElement, message) {
  input.setAttribute("aria-invalid", "true");
  errorElement.textContent = message;
}

function clearFieldError(input, errorElement) {
  input.removeAttribute("aria-invalid");
  errorElement.textContent = "";
}

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
  formMessage.hidden = false;
}

function validateForm() {
  let isValid = true;

  fields.forEach(({ input, error }) => clearFieldError(input, error));
  termsError.textContent = "";

  if (!nameInput.value.trim()) {
    showFieldError(nameInput, fields[0].error, "Vui lòng nhập họ và tên.");
    isValid = false;
  }

  emailInput.value = emailInput.value.trim();
  if (!emailInput.value || !emailInput.validity.valid) {
    showFieldError(emailInput, fields[1].error, "Vui lòng nhập địa chỉ email hợp lệ.");
    isValid = false;
  }

  const passwordIsValid =
    passwordInput.value.length >= 8 &&
    /[a-z]/.test(passwordInput.value) &&
    /[A-Z]/.test(passwordInput.value) &&
    /\d/.test(passwordInput.value);
  if (!passwordIsValid) {
    showFieldError(
      passwordInput,
      fields[2].error,
      "Mật khẩu cần ít nhất 8 ký tự, gồm chữ hoa, chữ thường và số."
    );
    isValid = false;
  }

  if (!termsInput.checked) {
    termsError.textContent = "Bạn cần đồng ý với điều khoản để tiếp tục.";
    isValid = false;
  }

  return isValid;
}

function saveRegistration(registration) {
  const savedRecords = localStorage.getItem(STORAGE_KEY);
  const registrations = savedRecords ? JSON.parse(savedRecords) : [];

  if (!Array.isArray(registrations)) {
    throw new Error("Dữ liệu đăng ký hiện có không hợp lệ.");
  }

  registrations.push(registration);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
}

fields.forEach(({ input, error }) => {
  input.addEventListener("input", () => {
    clearFieldError(input, error);
    formMessage.hidden = true;
  });
});

termsInput.addEventListener("change", () => {
  termsError.textContent = "";
  formMessage.hidden = true;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.hidden = true;

  if (!validateForm()) {
    const firstInvalidField = form.querySelector('[aria-invalid="true"]');
    (firstInvalidField || termsInput).focus();
    return;
  }

  const registration = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim().toLowerCase(),
    termsAccepted: true,
    createdAt: new Date().toISOString(),
  };

  try {
    saveRegistration(registration);
    showMessage(
      `Đăng ký thành công, ${registration.name}! Thông tin của bạn đã được lưu trên thiết bị này.`,
      "success"
    );
    form.reset();
    fields.forEach(({ input, error }) => clearFieldError(input, error));
  } catch (error) {
    console.error("Không thể lưu thông tin đăng ký vào LocalStorage.", error);
    showMessage(
      "Không thể lưu dữ liệu trong trình duyệt này. Hãy kiểm tra cài đặt lưu trữ rồi thử lại.",
      "error"
    );
  }
});
