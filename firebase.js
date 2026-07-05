// Firebase SDK Imports

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
getDatabase,
ref,
set,
push,
get,
child,
update,
onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


// ====================================
// FIREBASE CONFIG
// ====================================

const firebaseConfig = {

apiKey: "YOUR_API_KEY",

authDomain: "YOUR_PROJECT.firebaseapp.com",

databaseURL:
"https://YOUR_PROJECT-default-rtdb.firebaseio.com",

projectId: "YOUR_PROJECT_ID",

storageBucket:
"YOUR_PROJECT.appspot.com",

messagingSenderId: "123456789",

appId: "YOUR_APP_ID"

};


// ====================================
// INITIALIZE FIREBASE
// ====================================

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getDatabase(app);


// ====================================
// REGISTER USER
// ====================================

window.registerUser = async function(){

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

const name =
document.getElementById("fullname").value;

const village =
document.getElementById("village").value;

try{

const userCredential =
await createUserWithEmailAndPassword(
auth,
email,
password
);

const uid =
userCredential.user.uid;

await set(
ref(db,"users/"+uid),
{
name:name,
email:email,
village:village,
createdAt:new Date().toISOString()
}
);

alert("Registration Successful");

window.location.href="login.html";

}
catch(error){

alert(error.message);

}

};


// ====================================
// LOGIN USER
// ====================================

window.loginUser = async function(){

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

try{

await signInWithEmailAndPassword(
auth,
email,
password
);

alert("Login Successful");

window.location.href="complaint.html";

}
catch(error){

alert(error.message);

}

};


// ====================================
// LOGOUT USER
// ====================================

window.logoutUser = async function(){

await signOut(auth);

alert("Logged Out");

window.location.href="login.html";

};


// ====================================
// SUBMIT COMPLAINT
// ====================================

window.submitComplaint = async function(){

const title =
document.getElementById("title").value;

const category =
document.getElementById("category").value;

const priority =
document.getElementById("priority").value;

const description =
document.getElementById("description").value;

const village =
document.getElementById("village").value;

const location =
document.getElementById("location").value;

const phone =
document.getElementById("phone").value;

const complaintRef =
push(ref(db,"complaints"));

const complaintId =
complaintRef.key;

await set(
complaintRef,
{
complaintId,
title,
category,
priority,
description,
village,
location,
phone,

status:"Submitted",

createdAt:
new Date().toISOString()

}
);

alert(
"Complaint Submitted Successfully\n\nID: "
+ complaintId
);

};


// ====================================
// TRACK COMPLAINT
// ====================================

window.trackComplaint = async function(){

const complaintId =
document.getElementById("complaintId").value;

const dbRef = ref(db);

get(
child(
dbRef,
"complaints/"+complaintId
)
)
.then((snapshot)=>{

if(snapshot.exists()){

const data =
snapshot.val();

document.getElementById(
"status"
).innerHTML =
data.status;

document.getElementById(
"titleView"
).innerHTML =
data.title;

document.getElementById(
"categoryView"
).innerHTML =
data.category;

}
else{

alert(
"Complaint Not Found"
);

}

});

};


// ====================================
// UPDATE STATUS
// ADMIN
// ====================================

window.updateComplaintStatus =
async function(id,status){

await update(
ref(db,"complaints/"+id),
{
status:status
}
);

alert(
"Status Updated"
);

};


// ====================================
// LOAD COMPLAINTS
// ADMIN
// ====================================

window.loadComplaints =
function(){

const complaintsRef =
ref(db,"complaints");

onValue(
complaintsRef,
(snapshot)=>{

const data =
snapshot.val();

console.log(data);

}
);

};