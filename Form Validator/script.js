const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmpassword = document.getElementById("confirmpassword");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const isRequiredValid = checkRequired([username,email,password,confirmpassword])
    let isFormValid = isRequiredValid;
    if(isRequiredValid){
        const isUsernameValid = checkLength(username,3,15)
        const isEmailValid = checkEmail(email)
        const isPasswordValid = checkLength(password,6,25)
        const isPasswordMatch = checkPasswordMatch(password,confirmpassword)
    }
});


function checkLength(input,min,max){
    if(input.value.length < min){
        showError(input, `${formatFieldName(input)}must be at least ${min} characters.`)
        return false
    } else if(input.value.length < max){
        showError(input, `${formatFieldName(input)}must be at least ${min} characters.`)
        return false
    }
}

function checkRequired(inputArray) {
    let isValid = true
    inputArray.forEach(input => {
        if(input.value.trim() === ""){
            showError(input, `${formatFieldName(input)} is required`)
            isValid = false
        }
        else{
            showSuccess(input)
        }
    })
    return isValid
}
function formatFieldName(input){
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

function showError(input,message){
    const fromGroup = input.parentElement
    fromGroup.className = "form-group error"
    const small = fromGroup.querySelector("small")
    small.innerText = message
}
function showSuccess(input){
    const formGroup = input.parentElement
    formGroup.className = "form-group success"
}