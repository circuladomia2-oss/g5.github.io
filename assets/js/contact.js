
import {
  auth,
  onAuthStateChanged
} from "./firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "firebase/firestore";

const db = getFirestore(auth.app);

const form = document.getElementById("contactForm");
const button = document.getElementById("contactButton");

let currentUser = null;

onAuthStateChanged(auth, (user) => {
  currentUser = user;
});

if (form && button) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("cname").value.trim();
    const email = document.getElementById("cemail").value.trim();
    const message = document.getElementById("cmsg").value.trim();

    if (!name || !email || !message) {
      alert("Please complete all fields.");
      return;
    }

    if (name.length > 100 ||
        email.length > 254 ||
        message.length > 2000) {
      alert("Your input is too long.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const user = auth.currentUser;

    if (!user) {
      alert("Please log in before sending a message.");
      window.location.href = "pages/login.html";
      return;
    }

    button.disabled = true;
    button.textContent = "Sending...";

    try {
      await addDoc(collection(db, "contactMessages"), {
        name: name,
        email: email,
        message: message,
        userId: user.uid,
        createdAt: serverTimestamp()
      });

      alert("Your message was submitted successfully!");
      form.reset();

    } catch (error) {
      console.error("Contact form error:", error);

      alert(
        "Unable to send your message. Please try again."
      );

    } finally {
      button.disabled = false;
      button.textContent = "Send Message";
    }
  });
}
