let random = "";
function counter() {
    random = Math.ceil(1000 + Math.random() * 9000).toString();
    document.getElementById("countpara").innerText = random;
}
counter();
let Myname = document.getElementById("user");
let nameError = document.getElementById("nameError");
let phone = document.getElementById("phone");
let phoneError = document.getElementById("phoneError");
let password = document.getElementById("pass");
let passError = document.getElementById("passError");
let confirm = document.getElementById("conpass");
let conpassError = document.getElementById("conpassError");
Myname.addEventListener("input", function () {
    if (Myname.value !== 0 && Myname.value.length >= 3 && Myname.value.length <= 10 && Myname.value == Myname.value.trim()) {
        return nameError.innerText = "";
    }
})
phone.addEventListener("input", function () {
    if (phone.value !== 0 && phone.value == phone.value.trim() && phone.value.length == 10) {
        return phoneError.innerText = "";
    }
});
password.addEventListener("input", function () {
    if (password.value !== 0 && password.value.length >= 6 && pass.value.length <= 8) {
        return passError.innerText = ""
    }
});
confirm.addEventListener("input", function () {
    if (confirm.value !== 0 && password.value == confirm.value) {
        return conpassError.innerText = "";
    }
});
document.getElementById("phone").addEventListener("keypress", function (e) {
    if (isNaN(parseInt(e.key))) {
    e.preventDefault();
    }
});
function Mysubmit() {
    let name = document.getElementById("user");
    let nameError = document.getElementById("nameError");
    let phone = document.getElementById("phone");
    let phoneError = document.getElementById("phoneError");
    let password = document.getElementById("pass");
    let passError = document.getElementById("passError");
    let confirm = document.getElementById("conpass");
    let conpassError = document.getElementById("conpassError");
    let Myinp = document.getElementById("Myinp");
    nameError.innerText = "";
    phoneError.innerText = "";
    passError.innerText = "";
    conpassError.innerText = "";
    let condition = true;
    //user valid
    if (name.value == 0) {
        nameError.innerText = "Name can not be blank!";
        return condition = false;
    }
    else if (name.value !== name.value.trim()) {
        nameError.innerText = "Left/Right side space are not allowed!";
        return condition = false;
    }
    else if (name.value.length < 3) {
        nameError.innerText = "Name minimum 3 digit!";
        return condition = false;
    }
    else if (name.value.length > 10) {
        nameError.innerText = "Name maximum 10 digit!";
        return condition = false;
    }
    //phone valid
    else if (phone.value == 0) {
        phoneError.innerText = "Phone can not be blank!";
        return condition = false;
    }
    else if (phone.value !== phone.value.trim()) {
        phoneError.innerText = "Left/Right side space are not allowed!";
        return condition = false;
    }
    else if (phone.value.length !== 10) {
        phoneError.innerText = "Phone number must be 10 digit!";
        return condition = false;
    }
    //password valid
    if (password.value == 0) {
        passError.innerText = "Password can not be blank!!!";
        return condition = false;
    }
    else if (password.value.length < 6 || pass.value.length > 8) {
        passError.innerText = "Password should be atleast 6 to 8 digit!";
        return condition = false;
    }
    //confirm password
    if (confirm.value == 0) {
        conpassError.innerText = "Confirm password can not be blank!!!";
        return condition = false;
    }
    else if (password.value !== confirm.value) {
        conpassError.innerText = "Password is not match!!!";
        return condition = false;
    }
    //random match
    if (Myinp.value == 0) {
        alert("Please enter the security code!!!");
        return condition = false;
    }
    else if (Myinp.value !== random) {
        alert("Security code are not match!!!");
        return condition = false;
    }
    if (condition) {
        alert("Form Submitted Successfully!!!");

        let name = document.getElementById("user");
        let phone = document.getElementById("phone");
        let password = document.getElementById("pass");
        let obj = {
            Name: name.value,
            PhoneNo: phone.value,
            Password: password.value
        }
        localStorage.setItem("MyData", JSON.stringify(obj));
    }
}
document.getElementById("logto").addEventListener("click", function () {
    window.close("signup.html");
});
document.getElementById("Passeye").addEventListener("click", function () {
    let Password = document.getElementById("pass");
    if (Password.type == "password") {
        Password.type = "text";
        document.getElementById("Passeye2").style.visibility = "visible";
    }
});
document.getElementById("Passeye2").addEventListener("click", function () {
    let Password = document.getElementById("pass");
    if (Password.type == "text") {
        Password.type = "password";
        document.getElementById("Passeye2").style.visibility = "hidden";
    }
});