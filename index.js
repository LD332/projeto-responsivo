// Blue div items
const blueDiv = document.querySelector(".blue-container")
// buttons
const blueBoxLoginButton = document.querySelector(".login-button-blue-box");
const blueBoxSignupButton = document.querySelector(".signup-button-blue-box");
// Form items
// Sections
const login = document.querySelector(".login-section")
const signup = document.querySelector(".signup-section")
const loginForm = document.querySelector(".left-container")
const signupForm = document.querySelector(".right-container")
// Password and eye intems
const signupConfirmPasswordInput = document.querySelector(".signup-confirm-password");
const signupPasswordInput = document.querySelector(".signup-password");
const loginPasswordInput = document.querySelector(".login-password");
const signupConfirmPasswordEye = document.querySelector(".signup-confirm-password-eye");
const signupPasswordEye = document.querySelector(".signup-password-eye");
const loginPasswordEye = document.querySelector(".login-eye");
// E-mail items
const loginEmailInput = document.querySelector(".email-login-input");
const signupEmailInput = document.querySelector(".email-signup-input");
// Buttons
const loginButton = document.querySelector(".login-button-submit");
const signupButton = document.querySelector(".signup-button-submit");
// ERROR mensages
const signupEmailError = document.querySelector(".signup-email-error-message");
const loginEmailError = document.querySelector(".login-email-error-message");
const signupConfirmPasswordError = document.querySelector(".signup-confirm-password-error-message");
const loginPasswordError = document.querySelector(".login-password-error-message");
const signupPasswordError = document.querySelector(".signup-password-error-message")
const signupPasswordRequirements = document.querySelector(".password-requieriments");
// Requeriments separated
const passwordLengthRequirement = document.querySelector(".req-length");
const passwordUppercaseRequirement = document.querySelector(".req-uppercase");
const passwordNumberRequirement = document.querySelector(".req-number");
const passwordSpecialCharRequirement = document.querySelector(".req-special");
//Adictional items
const passwordRecoveryRememberMeDiv = document.querySelector(".remember-and-password-recovery")
//forms
const loginsubmi = document.querySelector(".login-form");
const signupsubmit = document.querySelector(".signup-form");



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

// Move to show the login form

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

// Move to show the signup form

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

// Login password eye toggle
loginPasswordEye.addEventListener("click", () => {

        if (loginPasswordInput.type === "password") {
                loginPasswordInput.type = "text";
                loginPasswordEye.classList.remove("bi-eye-slash");
                loginPasswordEye.classList.add("bi-eye");
        } else {
                loginPasswordInput.type = "password";
                loginPasswordEye.classList.remove("bi-eye");
                loginPasswordEye.classList.add("bi-eye-slash");
        }
},)
// Signup password eye toggle
signupPasswordEye.addEventListener("click", () => {

        if (signupPasswordInput.type === "password") {
                signupPasswordInput.type = "text";
                signupPasswordEye.classList.remove("bi-eye-slash");
                signupPasswordEye.classList.add("bi-eye");
        } else {
                signupPasswordInput.type = "password";
                signupPasswordEye.classList.remove("bi-eye");
                signupPasswordEye.classList.add("bi-eye-slash");
        }
},)
// Signup confirm password eye toggle
signupConfirmPasswordEye.addEventListener("click", () => {

        if (signupConfirmPasswordInput.type === "password") {
                signupConfirmPasswordInput.type = "text";
                signupConfirmPasswordEye.classList.remove("bi-eye-slash");
                signupConfirmPasswordEye.classList.add("bi-eye");
        } else {
                signupConfirmPasswordInput.type = "password";
                signupConfirmPasswordEye.classList.remove("bi-eye");
                signupConfirmPasswordEye.classList.add("bi-eye-slash");
        }
},)

// E-mail signup validation

signupsubmit.addEventListener("submit", (event) => {

        let signupEmail = false
        let signupPassword = false
        let signupPasswordConfirmation = false

                const emailValue = signupEmailInput.value;
                // signup email confirmation
                if (!emailValue.includes("@") || !emailValue.includes(".com")) {
                        signupEmailError.classList.remove("hide");
                        signupEmail = false
                } else {
                        signupEmailError.classList.add("hide");
                        signupEmail = true;
                }
                //signup passowrd confirmation
                if (signupPasswordInput.value !== "" && (signupPasswordInput.value.length < 8 || !/[A-Z]/.test(signupPasswordInput.value) || !/[0-9]/.test(signupPasswordInput.value) || !/[!@#$%^&*(),.?":{}|<>]/.test(signupPasswordInput.value))) {
                        signupPasswordRequirements.classList.remove("hide");
                        signupPassword = false
                } else {
                        signupPasswordRequirements.classList.add("hide");
                        signupPassword = true
                }
                // signup passowrd credential validation
                if (signupPasswordInput.value.length < 8) {
                        passwordLengthRequirement.classList.add("invalid");
                } else {
                        passwordLengthRequirement.classList.remove("invalid")
                }
                if (!/[A-Z]/.test(signupPasswordInput.value)) {
                        passwordUppercaseRequirement.classList.add("invalid");
                } else {
                        passwordUppercaseRequirement.classList.remove("invalid")
                }
                if (!/[0-9]/.test(signupPasswordInput.value)) {
                        passwordNumberRequirement.classList.add("invalid")
                } else {
                        passwordNumberRequirement.classList.remove("invalid")
                }
                if (!/[!@#$%^&*(),.?":{}|<>]/.test(signupPasswordInput.value)) {
                        passwordSpecialCharRequirement.classList.add("invalid")
                } else {
                        passwordSpecialCharRequirement.classList.remove("invalid")
                }
                if (signupPasswordInput.value === "") {
                        signupPasswordError.classList.remove("hide")
                } else {
                        signupPasswordError.classList.add("hide")
                }
                // signup confirm password validation 
                if (signupPasswordInput.value !== signupConfirmPasswordInput.value) {
                        signupConfirmPasswordError.classList.remove("hide");
                        signupPasswordConfirmation = false
                } else {
                        signupConfirmPasswordError.classList.add("hide");
                        signupPasswordConfirmation = true
                }

        if (signupEmail === false || signupPassword === false || signupPasswordConfirmation === false) {
                event.preventDefault();
        } else {
                loginForm.submit();
        }

})

loginsubmi.addEventListener("submit", (event) => {

        let loginEmail = false
        let loginPassword = false;

                const emailValue = loginEmailInput.value;

                if (!emailValue.includes("@") || !emailValue.includes(".com")) {
                        loginEmailError.classList.remove("hide");
                        loginEmail = false
                } else {
                        loginEmailError.classList.add("hide");
                        loginEmail = true
                }

                if (loginPasswordInput.value === "") {
                        loginPasswordError.classList.remove("hide");
                        passwordRecoveryRememberMeDiv.style.paddingTop = "13px";
                        loginPassword = false;
                } else {
                        loginPasswordError.classList.add("hide")
                        passwordRecoveryRememberMeDiv.style.paddingTop = "0px";
                        loginPassword = true;
                }

        if (loginEmail === false || loginPassword === false) {
                event.preventDefault();
        } else {
                loginForm.submit();
        }

})
