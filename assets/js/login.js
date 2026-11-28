
import {
  auth,
  signInWithEmailAndPassword
} from "./firebase-auth.js";

const form = document.getElementById("loginForm");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const button = form.querySelector('button[type="submit"]');

  button.disabled = true;
  button.textContent = "Logging in...";

  try {
    await signInWithEmailAndPassword(auth, email, password);

    window.location.replace("dashboard.html");
  } catch (error) {
    console.error(error.code);

    alert("Login failed. Please check your email and password.");
  } finally {
    button.disabled = false;
    button.textContent = "Login";
  }
});
