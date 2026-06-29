const blueBoxLoginButton = document.querySelector(".login-button-blue-box");
const blueBoxSignupButton = document.querySelector(".signup-button-blue-box");
const blueDiv = document.querySelector(".blue-container")
const login = document.querySelector(".login-section")
const signup = document.querySelector(".signup-section")

let blueBoxPosition = 0


blueBoxLoginButton.addEventListener("click", () => {

        
        blueDiv.style.transform = "translateX(100%)";
        login.classList.add("off");
        signup.classList.remove("off");
});

blueBoxSignupButton.addEventListener("click", () => {

        login.classList.remove("off");
        signup.classList.add("off");
        blueDiv.style.transform = "translateX(0%)";

});