var sidenav = document.querySelector(".side-navbar");

function openNavbar() {
    sidenav.style.left = "0";
}

function closeNavbar() {
    sidenav.style.left = "-60%";
}

function validateForm() {
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var message = document.getElementById('message').value;

    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
        alert('Please fill out all required fields.');
        return false;
    }

    return true;
}


var aboutUsContent  =document.getElementById('toggleAboutUs').addEventListener('click', function () {
    var aboutUsContent = document.querySelector('.about-us-content');
    aboutUsContent.style.display = (aboutUsContent.style.display === 'none' || aboutUsContent.style.display === '') ? 'block' : 'none';
});

function showSignupForm() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
}

function showLoginForm() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("signupForm").style.display = "none";
}
