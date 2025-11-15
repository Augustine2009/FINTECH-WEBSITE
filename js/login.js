const transitionButton = document.getElementById("create");

transitionButton.addEventListener('click', function() {
    document.getElementById('registration-form').style.display = "flex";
    document.body.style.height = 'max-height';
    document.getElementById('login-form').style.display = "none";
})
// Elements
const name = document.getElementById('name');
const nameChecker = document.getElementById('namecheck');

const email = document.getElementById('email');
const emailChecker = document.getElementById('emailchecker')

const password = document.getElementById('password');
const passwordChecker = document.getElementById('checkpassword');

const confirmPassword = document.getElementById('conpassword');
const confirmPasswordChecker = document.getElementById('checkpasswordagain');


const phone = document.getElementById('phonenumber');
const phoneChecker = document.getElementById('phonenumberchecker');

const gender = document.getElementById('gender');
const genderChecker = document.getElementById('genderchecker');

const country = document.getElementById('country');
const countryChecker = document.getElementById('checkcountry')

const info = document.getElementById('info');
const registerButton = document.getElementById('register');

const loginform = document.getElementById('loginform');

let registeredName = '';
let registeredPassword = '';
let registerEmail = '';
let registeredCountry = '';
let registeredGender = '';
let registeredPhone = null;

registerButton.addEventListener('click', function (e) {
    e.preventDefault();

    nameChecker.textContent = '';
    passwordChecker.textContent = '';
    emailChecker.textContent = '';
    confirmPasswordChecker.textContent = '';
    phoneChecker.textContent = '';
    genderChecker.textContent = '';
    countryChecker.textContent = '';
    document.getElementById('info2').textContent = '';
    const enteredName = (name.value || '').trim();
    const enteredPassword = password.value;
    const enteredEmail = email.value;
    const enteredCountry = country.value;
    const enteredGender = gender.value;
    const enteredPhone = phone.value;
    const enteredPasswordAgain = confirmPassword.value;

    let valid = true;

    if (enteredName === '') {
        nameChecker.innerHTML = 'Name is Required';
        valid = false;
    }

    if (enteredPassword.length < 6) {
        passwordChecker.innerHTML =
            'Password must contain at least 6 characters';
        valid = false;
    }

    if (enteredEmail === '') {
        emailChecker.innerHTML =
            'Email is required';
        valid = false;
    }

    if (enteredPhone === '') {
        phoneChecker.innerHTML = 'Phone is Required';
        valid = false;
    }

    if (enteredPhone.length < 11) {
        phoneChecker.innerHTML = "Phone Must contain up to 11 characters";
        valid = false;
    }

    if (enteredPhone.length > 11) {
        phoneChecker.innerHTML = "Phone can't  contain more than 11 characters";
        valid = false;
    }

    if (gender.value === 'Select') {
        genderChecker.innerHTML = "Gender Can't be empty";
        genderChecker.style.color = 'red';
        valid = false;
    }


    if (enteredCountry === '') {
        countryChecker.innerHTML = 'Country is Required';
        valid = false;
    }



    if (enteredPasswordAgain !== enteredPassword) {
        confirmPasswordChecker.innerHTML = "Password don't match ";
        valid = false;
    }
    if (valid) {
        registeredName = enteredName;
        registeredPassword = enteredPassword;
        registerEmail = enteredEmail;
        registeredCountry = enteredCountry;
        registeredGender = enteredGender;
        registeredPhone = enteredPhone;
        registeredPassword = enteredPasswordAgain;

        
        setTimeout(() => {

            localStorage.setItem("userName", registeredName);
            localStorage.setItem("userEmail", registerEmail);
            localStorage.setItem("userPassword", registeredPassword);

            document.getElementById('registration-info').textContent = "Registration Successful";
            document.getElementById("registration-form").style.display = "none";

        }, 2000);

        setTimeout(() => {
                    document.getElementById("registration-form").style.display = "none";

                    document.getElementById("login-form").style.display = "flex";
        }, 1000)

    }
});

const name2 = document.getElementById('2ndname');
const password2 = document.getElementById('2ndpassword');
const email2 = document.getElementById('2ndemail');
const loginButton = document.getElementById('loginbutton');
const info2 = document.getElementById('info2');

loginButton.addEventListener('click', function (e) {
    const storedName = localStorage.getItem('userName');
    const storedEmail = localStorage.getItem('userEmail');
    const storedPassword = localStorage.getItem('userPassword');
    e.preventDefault();
    info2.textContent = "";

    const loginName = (name2.value || "").trim();
    const loginEmail = (email2.value || "").trim()
    const loginPassword = password2.value;

    if (loginName === storedName && loginPassword === storedPassword && loginEmail === storedEmail) {
        info2.style.color = "green";
        info2.textContent = "Login Successful";

        setTimeout(() => {
            window.location.href = "index.html"; 
        }, 1500);
    } else {
        info2.style.color = "red";
        info2.textContent = "Invalid Credentials";
    }
});