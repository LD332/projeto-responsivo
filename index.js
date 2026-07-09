const blueBoxLoginButton = document.querySelector(".login-button-blue-box");
const blueBoxSignupButton = document.querySelector(".signup-button-blue-box");
const blueDiv = document.querySelector(".blue-container")
const login = document.querySelector(".login-section")
const signup = document.querySelector(".signup-section")
const loginForm = document.querySelector(".left-container")
const signupForm = document.querySelector(".right-container")
const loginPasswordInput = document.querySelector(".login-password");
const loginPasswordEye = document.querySelector(".login-eye");
const signupPasswordInput = document.querySelector(".signup-password");
const signupPasswordEye = document.querySelector(".signup-password-eye");
const signupConfirmPasswordInput = document.querySelector(".signup-confirm-password");
const signupConfirmPasswordEye = document.querySelector(".signup-confirm-password-eye");

function hideAll() {
        login.classList.add("blue-transition-off");
        signup.classList.add("blue-transition-off");
        signupForm.classList.add("hide");
        loginForm.classList.add("hide");
}

function loginShow() {
        login.classList.remove("blue-transition-off");
        login.classList.add("blue-transition-on");
        signupForm.classList.remove("hide");
        signupForm.classList.add("show"); 
}
function signupShow() {
        signup.classList.remove("blue-transition-off");
        signup.classList.add("blue-transition-on");
        loginForm.classList.remove("hide");
        loginForm.classList.add("show");
}
        signup.classList.add("blue-transition-off");
        loginForm.classList.add("hide");

// move to show the login form

blueBoxLoginButton.addEventListener("click", () => {

        signupForm.classList.remove("show");
        login.classList.remove("blue-transition-on");
        hideAll();
        blueDiv.style.transform = "translateX(100%)";


        setTimeout(() => {
                signup.classList.remove("off");
        }, 400);

        setTimeout(() => {
                signupShow()
        }, 1000);
});

// move to show the signup form

blueBoxSignupButton.addEventListener("click", () => {

        loginForm.classList.remove("show");
        signup.classList.remove("blue-transition-on");
        hideAll();
        blueDiv.style.transform = "translateX(0%)";


        setTimeout(() => {
                signup.classList.add("off");
        }, 400);

        setTimeout(() => {
                loginShow()
        }, 1000);
});

//login password eye toggle
loginPasswordEye.addEventListener("click", () => {

        if (loginPasswordInput.type === "password") {
                loginPasswordInput.type = "text";
                loginPasswordEye.classList.remove("bi-eye-slash");
                loginPasswordEye.classList.add("bi-eye");
        }else {
                loginPasswordInput.type = "password";
                loginPasswordEye.classList.remove("bi-eye");
                loginPasswordEye.classList.add("bi-eye-slash");
        }
},)
//signup password eye toggle
signupPasswordEye.addEventListener("click", () => {

        if (signupPasswordInput.type === "password") {
                signupPasswordInput.type = "text";
                signupPasswordEye.classList.remove("bi-eye-slash");
                signupPasswordEye.classList.add("bi-eye");
        }else {
                signupPasswordInput.type = "password";
                signupPasswordEye.classList.remove("bi-eye");
                signupPasswordEye.classList.add("bi-eye-slash");
        }
},)
//signup confirm password eye toggle
signupConfirmPasswordEye.addEventListener("click", () => {

        if (signupConfirmPasswordInput.type === "password") {
                signupConfirmPasswordInput.type = "text";
                signupConfirmPasswordEye.classList.remove("bi-eye-slash");
                signupConfirmPasswordEye.classList.add("bi-eye");
        }else {
                signupConfirmPasswordInput.type = "password";
                signupConfirmPasswordEye.classList.remove("bi-eye");
                signupConfirmPasswordEye.classList.add("bi-eye-slash");
        }
},)