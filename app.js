  import { onAuthStateChanged, signInWithEmailAndPassword, auth,GoogleAuthProvider,signInWithPopup } from "./config.js";
  
    const form = document.querySelector("#loginForm");
    const errorMessage = document.querySelector("#errorMessage");
    onAuthStateChanged(auth, (user) => {
      if (user) {
        window.location.replace("dashboard.html");
      }
    });
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      errorMessage.textContent = "";
      const email = document.querySelector("#email").value.trim();
      const password = document.querySelector("#password").value;
      try {
        await signInWithEmailAndPassword(auth, email, password);
      } catch (error) {
        console.error(error);
        errorMessage.textContent = "Login failed. Check your email and password.";
      }
    });
const provider = new GoogleAuthProvider();
document.querySelector("#googleBtn").addEventListener("click", async () => {
  errorMessage.textContent = ""; 
  try {
    const result = await signInWithPopup(auth, provider);
    console.log("Google login successful:");
  } catch (error) {
    console.error(error.code, error.message);
    errorMessage.textContent = "Google sign-in failed. Please try again.";
  }
});