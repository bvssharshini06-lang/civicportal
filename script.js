// ---------------------------
// SIGNUP FUNCTION
// ---------------------------
document.addEventListener("DOMContentLoaded", () => {

if (document.getElementById("signupForm")) {
    document.getElementById("signupForm").addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("signupName").value;
        const email = document.getElementById("signupEmail").value;
        const password = document.getElementById("signupPassword").value;

        const user = { name, email, password };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Account created successfully!");
        window.location.href = "login.html";
    });
}

// ---------------------------
// LOGIN FUNCTION
// ---------------------------
if (document.getElementById("loginForm")) {
    document.getElementById("loginForm").addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (storedUser && storedUser.email === email && storedUser.password === password) {
            alert("Login Successful!");
            localStorage.setItem("loggedIn", "true");
            window.location.href = "report.html";
        } else {
            alert("Incorrect email or password!");
        }
    });
}

// ---------------------------
// LOCATION FETCH FOR REPORT PAGE
// ---------------------------
if (document.getElementById("location")) {
    navigator.geolocation.getCurrentPosition(pos => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        document.getElementById("location").value = lat + ", " + lon;
    });
}

});
document.getElementById("issueForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const issue = {
        image: document.getElementById("image").value,
        department: document.getElementById("department").value,
        description: document.getElementById("description").value,
        location: document.getElementById("location").value,
        user: JSON.parse(localStorage.getItem("user")).email
    };

    // Save to localStorage (demo)
    let allIssues = JSON.parse(localStorage.getItem("issues")) || [];
    allIssues.push(issue);
    localStorage.setItem("issues", JSON.stringify(allIssues));

    // Save a flag to show status
    localStorage.setItem("lastStatus", "success");

    // Redirect to status page
    window.location.href = "status.html";
});
// Show report status on status.html
if (document.getElementById("statusMessage")) {
    const status = localStorage.getItem("lastStatus");

    const statusDiv = document.getElementById("statusMessage");

    if (status === "success") {
        statusDiv.innerHTML = "<h3 style='color:green;'>✅ Your report has been successfully submitted!</h3>";
    } else {
        statusDiv.innerHTML = "<h3 style='color:red;'>❌ Your report could not be submitted. Please try again.</h3>";
    }

    // Clear lastStatus so page refresh doesn't keep showing the old message
    localStorage.removeItem("lastStatus");
}