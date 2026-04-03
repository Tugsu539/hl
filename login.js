import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const form = document.getElementById("loginForm");
const errorEl = document.getElementById("loginError");

form?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (errorEl) errorEl.textContent = "";

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify({
      name: user.displayName || user.email,
      email: user.email
    }));

    alert("Амжилттай нэвтэрлээ!");
    window.location.href = "index.html";
  } catch (error) {
    if (errorEl) {
      errorEl.textContent = error.message;
    } else {
      alert(error.message);
    }
  }
});