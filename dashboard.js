import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "lost-found-fb927.firebaseapp.com",
  projectId: "lost-found-fb927",
  storageBucket: "lost-found-fb927.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function submitItem() {
  const type = document.getElementById("type").value;
  const item = document.getElementById("item").value;
  const color = document.getElementById("color").value;
  const location = document.getElementById("location").value;

  if (!type || !item || !color || !location) {
    alert("All fields are required");
    return;
  }

  try {
    await addDoc(collection(db, "items"), {
      type,
      item,
      color,
      location
    });
    alert("Item added successfully!");
    loadItems();
  } catch (e) {
    alert("Error: " + e.message);
  }
}

async function loadItems() {
  const list = document.getElementById("itemList");
  list.innerHTML = ""; // clear previous

  const querySnapshot = await getDocs(collection(db, "items"));
  querySnapshot.forEach((doc) => {
    const li = document.createElement("li");
    li.textContent = `${doc.data().type} - ${doc.data().item} - ${doc.data().color} - ${doc.data().location}`;
    list.appendChild(li);
  });
}

window.submitItem = submitItem;
window.loadItems = loadItems;
window.onload = loadItems;