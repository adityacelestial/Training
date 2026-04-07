const form = document.getElementById("form");


const nameEl = document.getElementById("name");
const emailEl = document.getElementById("email");
const phoneEl = document.getElementById("phone");
const passwordEl = document.getElementById("password");
const confirmEl = document.getElementById("confirm");
const ageEl = document.getElementById("age");


const errors = {
  name: document.getElementById("name-error"),
  email: document.getElementById("email-error"),
  phone: document.getElementById("phone-error"),
  password: document.getElementById("password-error"),
  confirm: document.getElementById("confirm-error"),
  age: document.getElementById("age-error"),
};

const strengthEl = document.getElementById("strength");



function validateName() {
  const v = nameEl.value.trim();

  if (!v) nameEl.setCustomValidity("Name is required");
  else if (!/^[A-Za-z ]{2,}$/.test(v))
    nameEl.setCustomValidity("Min 2 chars, letters only");
  else nameEl.setCustomValidity("");

  errors.name.textContent = nameEl.validationMessage;
}

function validateEmail() {
  const v = emailEl.value.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!v) emailEl.setCustomValidity("Email required");
  else if (!regex.test(v)) emailEl.setCustomValidity("Invalid email");
  else emailEl.setCustomValidity("");

  errors.email.textContent = emailEl.validationMessage;
}

function validatePhone() {
  const v = phoneEl.value.trim();

  if (!/^\d{10}$/.test(v))
    phoneEl.setCustomValidity("Enter exactly 10 digits");
  else phoneEl.setCustomValidity("");

  errors.phone.textContent = phoneEl.validationMessage;
}

function validatePassword() {
  const v = passwordEl.value;

  const strongRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/;

  if (!v) passwordEl.setCustomValidity("Password required");
  else if (v.length < 8)
    passwordEl.setCustomValidity("Min 8 characters");
  else if (!strongRegex.test(v))
    passwordEl.setCustomValidity("Include upper, lower, number, special char");
  else passwordEl.setCustomValidity("");

  errors.password.textContent = passwordEl.validationMessage;
}

function validateConfirm() {
  if (confirmEl.value !== passwordEl.value)
    confirmEl.setCustomValidity("Passwords do not match");
  else confirmEl.setCustomValidity("");

  errors.confirm.textContent = confirmEl.validationMessage;
}

function validateAge() {
  const v = Number(ageEl.value);

  if (!ageEl.value) ageEl.setCustomValidity("Age required");
  else if (v < 18 || v > 120)
    ageEl.setCustomValidity("Age must be 18–120");
  else ageEl.setCustomValidity("");

  errors.age.textContent = ageEl.validationMessage;
}



passwordEl.addEventListener("input", () => {
  const v = passwordEl.value;

  let strength = "Weak";

  if (v.length >= 8) strength = "Medium";

  if (
    v.length >= 8 &&
    /[A-Z]/.test(v) &&
    /[a-z]/.test(v) &&
    /\d/.test(v) &&
    /[@$!%*?&]/.test(v)
  ) {
    strength = "Strong";
  }

  strengthEl.textContent = `Strength: ${strength}`;

  validatePassword();
});



nameEl.addEventListener("blur", validateName);
emailEl.addEventListener("blur", validateEmail);
phoneEl.addEventListener("blur", validatePhone);
confirmEl.addEventListener("blur", validateConfirm);
ageEl.addEventListener("blur", validateAge);



form.addEventListener("submit", (e) => {
  e.preventDefault();

  validateName();
  validateEmail();
  validatePhone();
  validatePassword();
  validateConfirm();
  validateAge();

  if (!form.checkValidity()) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  document.getElementById("output").textContent =
    JSON.stringify(data, null, 2);
});