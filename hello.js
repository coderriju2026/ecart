document.getElementById("phoneNo").addEventListener("input", function(){
    let error1 = document.getElementById("error1");
    if(phoneNo.value !== 0 || phoneNo.value == phoneNo.value.trim() || phoneNo.value.length == 10){
        error1.innerText = "";
    }
});
document.getElementById("pass").addEventListener("input", function(){
    let Password = document.getElementById("pass");
    let error2 = document.getElementById("error2");
    if(Password.value !== 0 || Password.value.length >= 6 || Password.value.length <= 8){
        error2.innerText = "";
    }
});
document.getElementById("phoneNo").addEventListener("keypress", function (e) {
        if (isNaN(parseInt(e.key))) {
        e.preventDefault();
    }
});

function Login(){
    let phoneNo = document.getElementById("phoneNo");
    let error1 = document.getElementById("error1");
    let Password = document.getElementById("pass");
    let error2 = document.getElementById("error2");
    let data = JSON.parse(localStorage.getItem("MyData"));
    let decision = true;
    //phone number...
    if(phoneNo.value == 0){
        error1.innerText = "Phone number can not be blank!";
        return decision = false;
    }
    else if(phoneNo.value !== phoneNo.value.trim()){
        error1.innerText = "Left/Right side space are not allowed!";
        return decision = false;
    }
    else if(phoneNo.value.length !== 10){
        error1.innerText = "Phone number atleast 10 digit!";
        return decision = false;
    }
    //Password...
    else if(Password.value == 0){
        error2.innerText = "Phone number can not be blank!";
        return decision = false;
    }
    else if(Password.value.length < 6){
        error2.innerText = "Password should begit minimum atleast 6 digit!";
        return decision = false;
    }
    else if(Password.value.length > 8){
        error2.innerText = "Password is maximum atleast 8 digit!";
        return decision = false;
    }
    if(data.PhoneNo !== phoneNo.value || data.Password !== Password.value){
        document.getElementById("errorpage").style.visibility = "visible";
    }
    else{
        window.open("success.html");
    }
}
document.getElementById("Pop").addEventListener("click", function(){
    window.open("signup.html");
});
document.getElementById("failbtn").addEventListener("click", function(){
    document.getElementById("errorpage").style.visibility = "hidden";
});
document.getElementById("Passeye").addEventListener("click", function(){
    let Password = document.getElementById("pass");
    if(Password.type == "password"){
        Password.type = "text";
        document.getElementById("Passeye2").style.visibility = "visible";
    }
});
document.getElementById("Passeye2").addEventListener("click", function(){
    let Password = document.getElementById("pass");
    if(Password.type == "text"){
        Password.type = "password";
        document.getElementById("Passeye2").style.visibility = "hidden";
    }
});