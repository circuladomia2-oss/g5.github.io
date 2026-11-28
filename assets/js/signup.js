
import {
  auth,
  createUserWithEmailAndPassword,
  updateProfile
} from "./firebase-auth.js";

const form = document.getElementById("signupForm");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const button = form.querySelector('button[type="submit"]');

  if (password !== confirm) {
    alert("Passwords do not match.");
    return;
  }

  button.disabled = true;
  button.textContent = "Creating account...";

  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(result.user, {
      displayName: name
    });

    alert("Account created successfully!");
    window.location.replace("dashboard.html");

  } catch (error) {
    console.error(error.code);

    if (error.code === "auth/email-already-in-use") {
      alert("This email is already registered.");
    } else if (error.code === "auth/weak-password") {
      alert("Please choose a stronger password.");
    } else if (error.code === "auth/invalid-email") {
      alert("Please enter a valid email address.");
    } else {
      alert("Unable to create account. Please try again.");
    }

  } finally {
    button.disabled = false;
    button.textContent = "Create Account";
  }
});
