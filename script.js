function validateForm() {
  const name = document.getElementById("name").value.trim();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const age = parseInt(document.getElementById("age").value);
  const error = document.getElementById("error");

  error.innerText = "";

  // Username check
  if (username.length < 4) {
    error.innerText = "Username must be at least 4 characters!";
    return false;
  }

  // Phone number check
  if (!/^\d{10}$/.test(phone)) {
    error.innerText = "Phone number must be exactly 10 digits!";
    return false;
  }

  // Password checks
  if (password !== confirmPassword) {
    error.innerText = "Passwords do not match!";
    return false;
  }

  if (password.length < 6) {
    error.innerText = "Password must be at least 6 characters!";
    return false;
  }

  // Age validation
  if (age < 13 || age > 100) {
    error.innerText = "Age must be between 13 and 100.";
    return false;
  }

  // If no errors
  alert("Registration successful!");
  return true;
}

// Password strength checker
function checkStrength() {
  const strengthMeter = document.getElementById("passwordStrength");
  const password = document.getElementById("password").value;
  let strength = 0;

  if (password.length >= 6) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  strengthMeter.value = strength;
}