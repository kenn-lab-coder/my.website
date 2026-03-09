function login() {
    // Kunin ang role, username, at password mula sa HTML
    let role = document.getElementById("role").value; // "student" o "teacher"
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();
    let message = document.getElementById("message");

    // Sample credentials (demo purposes)
    const students = { "student1": "1234", "student2": "abcd" };
    const teachers = { "teacher1": "pass1", "teacher2": "pass2" };

    // Reset message
    message.innerHTML = "";
    
    // Login validation
    if(role === "student") {
        if(user in students && students[user] === pass) {
            message.innerHTML = "Student Login Successful!";
            message.style.color = "green";
            // Redirect to student dashboard after 1 second
            setTimeout(() => {
                window.location.href = "student-dashboard.html";
            }, 1000);
        } else {
            message.innerHTML = "Invalid Student Login";
            message.style.color = "red";
        }
    } else if(role === "teacher") {
        if(user in teachers && teachers[user] === pass) {
            message.innerHTML = "Teacher Login Successful!";
            message.style.color = "green";
            // Redirect to teacher dashboard after 1 second
            setTimeout(() => {
                window.location.href = "teacher-dashboard.html";
            }, 1000);
        } else {
            message.innerHTML = "Invalid Teacher Login";
            message.style.color = "red";
        }
    } else {
        message.innerHTML = "Please select a valid role";
        message.style.color = "red";
    }
}

// Sample credentials
const students = { "student1": "1234", "student2": "abcd" };
const teachers = { "teacher1": "pass1", "teacher2": "pass2" };

// Show/hide sections
function showSection(sectionId){
  document.getElementById('home').classList.add('hidden');
  document.getElementById('login').classList.add('hidden');
  document.getElementById('studentDashboard').classList.add('hidden');
  document.getElementById('teacherDashboard').classList.add('hidden');

  document.getElementById(sectionId).classList.remove('hidden');
}

function login() {
    const role = document.getElementById("role").value;
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    message.innerHTML = "";

    if(role === "student") {
        if(user in students && students[user] === pass) {
            message.innerHTML = "Student Login Successful!";
            message.style.color = "green";
            document.getElementById("studentName").innerText = user;
            setTimeout(() => showSection('studentDashboard'), 1000);
        } else {
            message.innerHTML = "Invalid Student Login";
            message.style.color = "red";
        }
    } else if(role === "teacher") {
        if(user in teachers && teachers[user] === pass) {
            message.innerHTML = "Teacher Login Successful!";
            message.style.color = "green";
            document.getElementById("teacherName").innerText = user;
            setTimeout(() => showSection('teacherDashboard'), 1000);
        } else {
            message.innerHTML = "Invalid Teacher Login";
            message.style.color = "red";
        }
    }
}

function logout() {
  showSection('home');
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("message").innerHTML = "";
}