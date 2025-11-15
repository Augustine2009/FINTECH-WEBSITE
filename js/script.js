const logoutButton = document.getElementById('logout');

logoutButton.addEventListener('click', function() {
    setTimeout(() => {
            window.location.href = "login.html"; 
    }, 500);
})