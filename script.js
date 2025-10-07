document.getElementById("registerForm")?.addEventListener("submit", function(event) {
  event.preventDefault(); // stop page refresh

  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match! ❌");
    return;
  }

  alert("Registration Successful! ✅");
});
