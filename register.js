import { auth, createUserWithEmailAndPassword, onAuthStateChanged, addDoc, collection, db } from "./config.js";

let isRegisterState = false;


onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("user logged in")
    console.log(user)
    
    if (!isRegisterState) {
      window.location.replace("dashboard.html")
    }
  } else {
    console.log("user not logged in");
  }
});


let validateForm = () => {
  const email = document.querySelector("#emailInput").value.trim()
  const password = document.querySelector("#passwordInput").value
  
  if (!email) return false
  if (password.length < 6) return false
  
  return true
}


let registerUser = async () => {
  if (!validateForm()) {
    alert("fill the form correctly")
    return
  }
  
  const email = document.querySelector("#emailInput").value.trim()
  const password = document.querySelector("#passwordInput").value
  
  try {
    isRegisterState = true;

    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user;
    
    await addDoc(collection(db, "users"), { 
      displayName: user.displayName || null,
      email: user.email,
      contact: user.phoneNumber || null,
      user_id: user.uid,
    })
    
    console.log("user data successfully stored in db.")
    
    window.location.replace("dashboard.html")
    
  } catch (error) {
    isRegisterState = false;
    console.error(error);
    alert(error.message);
  }
}

document.querySelector("#createUser-btn").addEventListener("click", () => registerUser());