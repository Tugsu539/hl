import { auth } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const form = document.getElementById("signupForm");
const errorEl = document.getElementById("signupError");

form?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const role = document.getElementById("signupRole").value;

  errorEl.textContent = "";

  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);

    await updateProfile(cred.user, {
      displayName: name
    });

    localStorage.setItem("role", role);

    alert("Амжилттай бүртгэгдлээ. Одоо login хийнэ үү.");
    window.location.href = "login.html";
  } catch (error) {
    errorEl.textContent = error.message;
    console.error(error);
  }
});