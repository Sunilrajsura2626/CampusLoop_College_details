
// ==========================================
// CAMPUSLOOP - ADMIN AUTHENTICATION
// Registration + Login + Dashboard + Logout
// ==========================================


// ==========================================
// 1. ADMIN REGISTRATION
// ==========================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("adminName").value.trim();
        const email = document.getElementById("adminEmail").value.trim().toLowerCase();
        const password = document.getElementById("adminPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("message");

        // Check empty values
        if (!name || !email || !password || !confirmPassword) {

            message.style.color = "red";
            message.textContent = "Please fill all fields!";
            return;

        }

        // Check password length
        if (password.length < 8) {

            message.style.color = "red";
            message.textContent = "Password must contain at least 8 characters!";
            return;

        }

        // Check password match
        if (password !== confirmPassword) {

            message.style.color = "red";
            message.textContent = "Passwords do not match!";
            return;

        }

        // Check existing admin
        const existingAdmin = localStorage.getItem("campusAdmin");

        if (existingAdmin) {

            message.style.color = "red";
            message.textContent = "Admin account already registered!";
            return;

        }

        // Create admin object
        const admin = {
            name: name,
            email: email,
            password: password
        };

        // Save admin details
        localStorage.setItem("campusAdmin", JSON.stringify(admin));

        message.style.color = "#22c55e";
        message.textContent = "Registration successful!";

        // Redirect to login
        setTimeout(function() {

            window.location.href = "/HTML/admin-login.html";

        }, 1500);

    });

}




// ==========================================
// 2. ADMIN LOGIN
// ==========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("adminEmail").value.trim().toLowerCase();
        const password = document.getElementById("adminPassword").value;
        const message = document.getElementById("message");

        const savedAdmin = localStorage.getItem("campusAdmin");

        if (!savedAdmin) {
            message.textContent = "Please register first!";
            message.style.color = "red";
            return;
        }

        const admin = JSON.parse(savedAdmin);

        if (email === admin.email && password === admin.password) {

            sessionStorage.setItem("adminLoggedIn", "true");
            sessionStorage.setItem("adminName", admin.name);

            message.textContent = "Login successful!";
            message.style.color = "green";

            window.location.href = "/HTML/admin-dashboard.html";

        } else {

            message.textContent = "Invalid email or password!";
            message.style.color = "red";

        }

    });

}


// ==========================================
// 3. ADMIN DASHBOARD ACCESS
// ==========================================

if (document.body.dataset.page === "admin-dashboard") {

    const isLoggedIn = sessionStorage.getItem("adminLoggedIn");

    if (isLoggedIn !== "true") {

        window.location.replace("/HTML/admin-login.html");

    } else {

        const name = sessionStorage.getItem("adminName") || "Admin";

        const adminNameElement = document.getElementById("adminName");
        const welcomeNameElement = document.getElementById("welcomeName");

        if (adminNameElement) {
            adminNameElement.textContent = name;
        }

        if (welcomeNameElement) {
            welcomeNameElement.textContent = name;
        }

    }

}


// ==========================================
// 4. ADMIN LOGOUT
// ==========================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function() {

        sessionStorage.removeItem("adminLoggedIn");
        sessionStorage.removeItem("adminName");

        window.location.href = "/HTML/admin-login.html";

    });

}


// STUDENT REGISTRATION

const studentRegisterForm = document.getElementById("studentRegisterForm");

if (studentRegisterForm) {

    studentRegisterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("studentName").value.trim();
        const registerNumber = document.getElementById("registerNumber").value.trim();
        const department = document.getElementById("department").value;
        const year = document.getElementById("year").value;
        const email = document.getElementById("studentEmail").value.trim().toLowerCase();
        const password = document.getElementById("studentPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("message");

        if (password !== confirmPassword) {
            message.style.color = "#ff7777";
            message.textContent = "Passwords do not match!";
            return;
        }

        let students = JSON.parse(localStorage.getItem("campusStudents")) || [];

        const existingStudent = students.find(student =>
            student.email === email ||
            student.registerNumber === registerNumber
        );

        if (existingStudent) {
            message.style.color = "#ff7777";
            message.textContent = "Email or Register Number already exists!";
            return;
        }

        const student = {
            name: name,
            registerNumber: registerNumber,
            department: department,
            year: year,
            email: email,
            password: password
        };

        students.push(student);

        localStorage.setItem("campusStudents", JSON.stringify(students));

        message.style.color = "#a8e6b5";
        message.textContent = "Registration Successful!";

        studentRegisterForm.reset();

        setTimeout(function () {
            window.location.href = "student-login.html";
        }, 1500);

    });
}


// STUDENT LOGIN

const studentLoginForm = document.getElementById("studentLoginForm");

if (studentLoginForm) {

    studentLoginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("studentLoginEmail")
            .value.trim().toLowerCase();

        const password = document.getElementById("studentLoginPassword").value;

        const message = document.getElementById("message");

        const students = JSON.parse(
            localStorage.getItem("campusStudents")
        ) || [];

        const loggedStudent = students.find(student =>
            student.email === email &&
            student.password === password
        );

        if (loggedStudent) {

            sessionStorage.setItem("studentLoggedIn", "true");

            sessionStorage.setItem(
                "studentName",
                loggedStudent.name
            );

            sessionStorage.setItem(
                "studentRegisterNumber",
                loggedStudent.registerNumber
            );

            sessionStorage.setItem(
                "studentDepartment",
                loggedStudent.department
            );

            window.location.href = "dashboard.html";

        } else {

            message.style.color = "#ff7777";

            message.textContent =
                "Invalid Email or Password!";

        }

    });

}


