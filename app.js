const form = document.querySelector('.form-container');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const phoneNumber = document.getElementById('phoneNumber');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  checkInputs();
});

function checkInputs() {
  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const emailValue = email.value.trim();
  const phoneNumberValue = phoneNumber.value.trim();
  const passwordValue = password.value.trim();
  const confirmPasswordValue = confirmPassword.value.trim();

  if (firstNameValue === '') {
    setErrorFor(firstName);
  }

  if (lastNameValue === '') {
    setErrorFor(lastName);
  }
  if (emailValue === '') {
    setErrorFor(email);
  }
  if (phoneNumberValue === '') {
    setErrorFor(phoneNumber);
  }
  if (passwordValue === '') {
    setErrorFor(password);
  }
  if (confirmPasswordValue === '') {
    setErrorFor(confirmPassword);
  }
}

function setErrorFor(input) {
  const formGroup = input.parentElement;
  formGroup.className = 'form-group error';
}
