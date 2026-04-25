// Show / Hide Password
function togglePassword(id, icon) {
  const input = document.getElementById(id);

  if (input.type === "password") {
    input.type = "text";
    icon.textContent = "🙈";
  } else {
    input.type = "password";
    icon.textContent = "👁";
  }
}

// Email Validation
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Password Validation
function validatePassword(password) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);
}

// SIGN UP
function signup() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const error = document.getElementById("error");

  error.textContent = "";

  if (!validateEmail(email)) {
    return (error.textContent = "Invalid email format");
  }

  if (!validatePassword(password)) {
    return (error.textContent =
      "Password must contain uppercase, lowercase, number, special character and 8+ length");
  }

  if (password !== confirmPassword) {
    return (error.textContent = "Password is not same");
  }

  // Save in localStorage (fake database)
  localStorage.setItem("user", JSON.stringify({ name, email, password }));

  alert("Signup Successful ✅");
  window.location.href = "index.html";
}
// FIXED USER (hardcoded)
const fixedUser = {
  email: "admin@gmail.com",
  password: "Admin@123"
};

// LOGIN FUNCTION
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (email === fixedUser.email && password === fixedUser.password) {
    alert("Login Successful ✅");
  } else {
    alert("Invalid email or password ❌");
  }
}


// particles generator
const particlesContainer = document.querySelector(".particles");

for (let i = 0; i < 40; i++) {
  const span = document.createElement("span");

  span.style.left = Math.random() * 100 + "vw";
  span.style.animationDuration = 5 + Math.random() * 5 + "s";

  particlesContainer.appendChild(span);
}