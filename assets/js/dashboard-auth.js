
import {
  auth,
  onAuthStateChanged,
  signOut
} from "./firebase-auth.js";

const welcome = document.getElementById("userWelcome");
const logoutButton = document.getElementById("logoutBtn");

// Check if the user is logged in
onAuthStateChanged(auth, (user) => {

  if (!user) {
    window.location.replace("login.html");
    return;
  }

  // Show dashboard after authentication
  document.documentElement.style.visibility = "visible";

  // Display logged-in user's name
  if (welcome) {
    welcome.textContent =
      "Welcome, " + (user.displayName || user.email) + "!";
  }

});

// Logout
if (logoutButton) {
  logoutButton.addEventListener("click", async () => {

    logoutButton.disabled = true;
    logoutButton.textContent = "Logging out...";

    try {
      await signOut(auth);

      window.location.replace("login.html");

    } catch (error) {
      console.error("Logout error:", error);

      alert("Unable to log out. Please try again.");

      logoutButton.disabled = false;
      logoutButton.textContent = "Logout";
    }

  });
}
