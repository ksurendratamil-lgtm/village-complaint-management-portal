// ===============================
// VCMP - APP.JS
// Village Complaint Management Portal
// ===============================


// ===============================
// GENERATE COMPLAINT ID
// ===============================

function generateComplaintId() {

    const randomNumber =
        Math.floor(Math.random() * 999999);

    return "VCMP" + randomNumber;

}


// ===============================
// REGISTER VALIDATION
// ===============================

function validateRegister() {

    const name =
        document.getElementById("fullname")?.value;

    const email =
        document.getElementById("email")?.value;

    const password =
        document.getElementById("password")?.value;

    const confirmPassword =
        document.getElementById("confirmPassword")?.value;

    if (!name || !email || !password) {

        alert("Please fill all fields");

        return false;

    }

    if (password !== confirmPassword) {

        alert("Passwords do not match");

        return false;

    }

    alert("Registration Form Valid");

    return true;

}


// ===============================
// LOGIN VALIDATION
// ===============================

function validateLogin() {

    const email =
        document.getElementById("email")?.value;

    const password =
        document.getElementById("password")?.value;

    if (!email || !password) {

        alert("Enter Email and Password");

        return false;

    }

    return true;

}


// ===============================
// COMPLAINT FORM VALIDATION
// ===============================

function validateComplaint() {

    const title =
        document.getElementById("title")?.value;

    const category =
        document.getElementById("category")?.value;

    const description =
        document.getElementById("description")?.value;

    if (!title || !category || !description) {

        alert("Please complete all complaint details");

        return false;

    }

    return true;

}


// ===============================
// SUBMIT COMPLAINT
// ===============================

function submitComplaintForm() {

    if (!validateComplaint()) {

        return;

    }

    const complaintId =
        generateComplaintId();

    alert(
        "Complaint Submitted Successfully!\n\nComplaint ID: " +
        complaintId
    );

    localStorage.setItem(
        "lastComplaintId",
        complaintId
    );

}


// ===============================
// TRACK COMPLAINT
// ===============================

function searchComplaint() {

    const complaintId =
        document.getElementById("complaintId")?.value;

    if (!complaintId) {

        alert("Enter Complaint ID");

        return;

    }

    document.getElementById("status").innerHTML =
        "Work In Progress";

    document.getElementById("titleView").innerHTML =
        "Road Damage";

    document.getElementById("categoryView").innerHTML =
        "Road Issue";

}


// ===============================
// GPS LOCATION
// ===============================

function getCurrentLocation() {

    if (!navigator.geolocation) {

        alert("Geolocation not supported");

        return;

    }

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;

            alert(
                "Location Captured\n\nLatitude: " +
                latitude +
                "\nLongitude: " +
                longitude
            );

            const locationInput =
                document.getElementById("location");

            if (locationInput) {

                locationInput.value =
                    latitude + ", " + longitude;

            }

        },

        function(error) {

            alert(
                "Unable to fetch location"
            );

        }

    );

}


// ===============================
// ADMIN STATUS UPDATE
// ===============================

function updateStatus(status) {

    alert(
        "Complaint Status Updated To: " +
        status
    );

}


// ===============================
// DASHBOARD COUNTERS
// ===============================

function loadDashboardStats() {

    const total =
        document.getElementById("totalComplaints");

    const pending =
        document.getElementById("pendingComplaints");

    const progress =
        document.getElementById("progressComplaints");

    const resolved =
        document.getElementById("resolvedComplaints");

    if (total) total.innerHTML = "1250";

    if (pending) pending.innerHTML = "90";

    if (progress) progress.innerHTML = "180";

    if (resolved) resolved.innerHTML = "980";

}


// ===============================
// PAGE LOAD
// ===============================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadDashboardStats();

    }
);