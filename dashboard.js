  import { auth, onAuthStateChanged, signOut, deleteUser } from "./config.js";
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.replace("login.html"); 
    }
  });
  const logoutUser = async () => {
    try {
      await signOut(auth);
      console.log("Successfully signed out");
    } catch (error) {
      console.error(error);
    }
  };     
const deleteAccount = async () => {
  const user = auth.currentUser;
  if (!user) return;
  
  try {
    await deleteUser(user);
    console.log("User account deleted!");
  } catch (error) {
    console.error(error);
  }
};  
  document.querySelector("#logoutBtn").addEventListener("click", logoutUser);
  
   document.querySelector("#deleteAccount").addEventListener("click", deleteAccount)