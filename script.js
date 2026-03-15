document.addEventListener("DOMContentLoaded", function(){

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passInput = document.getElementById("password");
    const confirmPassInput = document.getElementById("comfirmPass");
    const emailError = document.getElementById("emailError");
    const passError = document.getElementById("passError");
    const comfirmError = document.getElementById("comfirmError");
    const showHidenBotton = document.getElementById("show-hide");

    loginForm.addEventListener("submit", function(event){
        event.preventDefault();
        // agregar metodo que valide todo el formulario
        valideForm();
    })

    emailInput.addEventListener("blur", function(){
        // agregar metodo que valide el email
        valideEmail()

    })

    emailInput.addEventListener("change", function(){
         // agregar metodo que limpie el error
        clearError(emailError)
        
    })

    passInput.addEventListener("change", function(){
         // agregar metodo que limpie el error
        clearError(passError)
        
    })

    confirmPassInput.addEventListener("change", function(){
        clearError(comfirmError)
    })

    showHidenBotton.addEventListener("click", function(){   
        if (passInput.type == "password") {
            passInput.type = "text"
            confirmPassInput.type = "text"
        }else{
            passInput.type = "password"
            confirmPassInput.type = "password"
        }
    })

    function valideForm(){
        const isValidEmail = valideEmail()
        const isValidPassword = validePassword()
        const passwordMatch = validePasswordMatch()

        if(isValidEmail && isValidPassword && passwordMatch){
            // guardar el email en el LocaStorage y generar un JSON 
        saveLocalStorage()   
        alert("Has ingresado con exito")
    }
    }

    function valideEmail(){
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const emailValue = emailInput.value.trim() // el trim elimina los espacios vacios al comienzo y final del input

        if (!regex.test(emailValue)) {
            showError(emailError, "Ingrese un email valido")
            return false
            
        }

        return true
    }

    function validePassword(){
        const passworValue = passInput.value.trim()

        if (passworValue.length < 6) {
            showError(passError, "Ingrese una constraseña de al menos 6 caracteres")
            return false            
        }

        return true 
    }

    function validePasswordMatch(){
        const passworValue = passInput.value.trim()
        const comfirmPassMatch = confirmPassInput.value.trim()

        if (passworValue !=comfirmPassMatch) {
            showError(comfirmError, "Las contraseñas no coinciden")
            return false
        }

        return true
    }

    function showError (errorElement, message){
        errorElement.innerHTML = message;
        errorElement.style.display = "block";
    }

    function clearError (errorElement,){
        errorElement.innerHTML = " ";
        errorElement.style.display = "none";
    }

    function  saveLocalStorage(){
        const emailValue = emailInput.value.trim();
        localStorage.setItem("email", emailValue)
        const body = bodyBuilderJSON()
        console.log(body)

    }

    function bodyBuilderJSON(){
        return{
            "email":  emailInput.value,
            "password": passInput.value
        }
    }



})