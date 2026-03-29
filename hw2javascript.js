/*
    Name: Branch Heard
    Date created:2/26/26
    Date Last updated:2/27/26
    Purpose: TP HW 1 HTML form
    */

// dynamic date code
const d = new Date()
let text = d.toLocaleDateString();
document.getElementById("today").innerHTML = text;

// range slider js 
let slider = document.getElementById("range");
let output = document.getElementById("range-slider");
output.innerHTML = slider.value;

slider.oninput = function () {output.innerHTML = this.value;};

// first name validation 
function validateFname() {
    fname = document.getElementById("fname").value.trim();
    var namePattern = /^[a-zA-Z'-]+$/;

    if (fname == "") {
        document.getElementById("fname-error").innerHTML = 
        "First name field cannot be empty";
        return false;
    } else if (fname != "") {
        if (!fname.match(namePattern)) {
        document.getElementById("fname-error").innerHTML = 
        "Letters, dashes, and apstrophies are only allowed";
        return false;
        } else if (fname.length < 2) {
            document.getElementById("fname-error").innerHTML = 
            "First name must have 2 characters or more";
            return false;
        } else if (fname.length > 30) {
            document.getElementById("fname-error").innerHTML = 
            "First name cannot be more than 30 characters";
            return false;
        } else {
            document.getElementById("fname-error").innerHTML = "";
            return true;
        }
    }
}

// middle initial validation 

function validatemiddleinitial() {
    let middleinitial = document.getElementById("middleinitial").value;
    const namePattern = /^[A-Z]$/;

    middleinitial = middleinitial.toUpperCase();
    document.getElementById("middleinitial").value = middleinitial;
    if (!middleinitial.match(namePattern)) {
        document.getElementById("middleinitial-error").innerHTML = 
        "The middle initial should be one uppercase letter";
        return false;
    } else {
        document.getElementById("middleinitial-error").innerHTML = "";
        return true;
    }
}

// last name validation 

function validateLname() {
    Lname = document.getElementById("Lname").value.trim();
    var namePattern = /^[a-zA-Z'-]+$/;

    if (Lname == "") {
        document.getElementById("Lname-error").innerHTML = 
        "Last name field cannot be empty";
        return false;
    } else if (Lname != "") {
        if (!Lname.match(namePattern)) {
        document.getElementById("Lname-error").innerHTML = 
        "Letters, dashes, and apstrophies are only allowed";
        return false;
        } else if (Lname.length < 2) {
            document.getElementById("Lname-error").innerHTML = 
            "Last name must have 2 characters or more";
            return false;
        } else if (Lname.length > 30) {
            document.getElementById("Lname-error").innerHTML = 
            "Last name cannot be more than 30 characters";
            return false;
        } else {
            document.getElementById("Lname-error").innerHTML = "";
            return true;
        }
    }
}

// date of birth validation

function validatedob() {
    dob=document.getElementById("dob");
    let date = new Date(dob.value);
    let maxDate = new Date().setFullYear(new Date().getFullYear() - 120);

    if (date > new Date()) {
        document.getElementById("dob-error").innerHTML = 
        "Date of Birth cannot be in the future";
        dob.value = "";
        return false;
    } else if(date > new Date(maxDate)) {
        document.getElementById("dob-error").innerHTML =
        "Date cannot be more that 120 years in the past";
        dob.value = "";
        return false;
    } else {
        document.getElementById("dob-error").innerHTML = "";
        return true
    } 
}

// social security number validation

function validatessn() {
    const ssn = document.getElementById("ssn").value;
    
     // ssn pattern
    const ssnR = /^[0-9]{3}-?[0-9]{2}-?[0-9]{4}$/;

    if (!ssnR.test(ssn)) {
        document.getElementById("ssn-error").innerHTML=
        "Please enter valid Social Security Number.";
        return false;  
    } else {
        document.getElementById("ssn-error").innerHTML = "";
        return true;
    }
}

// address 1 validation

function validateaddress1() {
    var ad1 = document.getElementById("address1").value;
    console.log(ad1);
    console.log(ad1.length);

    if (ad1.length <2) {
        document.getElementById("address1-error").innerHTML =
        "Please enter adress 1 here"; 
        return false;
    } else {
        document.getElementById("address1-error").innerHTML ="";
        return true;
    }
}
// city validation

function validatecity() {
    city = document.getElementById("city").value.trim();

    if (!city) {
        document.getElementById("city-error").innerHTML = 
        "City is required";
        return false;
    } else {
        document.getElementById("city-error").innerHTML = "";
        return true;
    }
}

// zip code validation

function validateZipcode() {
    const zipInput = document.getElementById("zipcode");
    let zip = zipInput.value.replace(/[^\d-]/g, "") // this should remove any figures that are not numbers or dashes

    if (!zip) {
        document.getElementById("zipcode-error").innerHTML =
        "Zip code is required";
        return false;
    }

    if (zip.length > 5) {
        zip = zip.slice(0,5); // keeps digits limited to 5 charecters 
    }

    zipInput.value = zip;
    document.getElementById("zipcode-error").innerHTML = ""
    return true;

}

// email validation 

function validateEmail() {
    let email = document.getElementById("email").value;
    var emailR = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/; // pattern for email this was a pain to type out lol

    if (email =="") {
        document.getElementById("email-error").innerHTML =
        "Email cannot be empty";
        return false;
    } else if (!email.match(emailR)){
        document.getElementById("email-error").innerHTML =
        "Enter valid email here"
        return false;
    } else {
        document.getElementById("email-error").innerHTML = "";
        return true
    }
}

// phone number validation 
function validatephonenumber() {
    const phoneInput = document.getElementById("phonenumber");
    const phone = phoneInput.value.replace(/\D/g, "") // takes away values that are not numbers
    
    if (phone.length != 10) {
        document.getElementById("phonenumber-error").innerHTML =
        "Phone number cannot be left blank.";
        return false;
    }

    const formattedPhone = 
    phone.slice(0,3) +"-"+ phone.slice(3,6) +"-"+ phone.slice(6)
    phoneInput.value = formattedPhone;
    document.getElementById("phonenumber-error").innerHTML = "";
    return true;
}

// username validation 

function validateusername() {
    username = document.getElementById("username").value;
    // makes the username lowercase 
    username = username.toLowerCase();
    // username is displayed in lowercase
    document.getElementById("username").value = username;

    if (username.length === 0) {
        document.getElementById("username-error").innerHTML = 
        "Username cannot be empty";
        return false
    }

    // makes sure the username does not start with a number 
    if   (!isNaN(username.charAt(0))) {
        document.getElementById("username-error").innerHTML = 
        "Username cannot begin with a number";
        return false;
    }

//checks that username is only made up of letters, numbers, and/or underscores 
    let regex = /^[a-zA-Z0-9_]+$/;
    if (!regex.test(username)) {
        document.getElementById("username-error").innerHTML =
        "The Username can only consist of letters, numbers, and/or underscores";
        return false;
    } else if (username.length < 5) {
        document.getElementById("username-error").innerHTML =
        "Username should be at least 5 characters";
        return false;

        //makes sure that the username does not have more than 30 characters
    } else if (username.length > 30) {
        document.getElementById("username-error").innerHTML =
        "Username should not be more than 30 characters";
        return false;

    } else { // once the checks have passed the username becomes valid
        document.getElementById("username-error").innerHTML = "";
        return true;
    }

}

// password validation

function validatepassword() {
    const password = document.getElementById("password").value;
    const username =document.getElementById("username").value;

    //sets up and initializes array
    const errorMessage = [];

    // checks lowercase letters
    if (!password.match(/[a-z]/)) {
        errorMessage.push("Enter at least one lowercase letter");
    }
    // checks for uppercase letters
     if (!password.match(/[A-Z]/)) {
        errorMessage.push("Enter at least one uppercase letter");
    }
    // checks for numbers
     if (!password.match(/[0-9]/)) {
        errorMessage.push("Enter at least one number");
    }
    // checks for other characters 
     if (!password.match(/[!\@#\$%&*\-_\\.+\(\)]/)) {
        errorMessage.push("Enter at least one unique character");
    }
    // makes sure that the username is not the password 
     if (password == username || password.includes(username)) {
        errorMessage.push("Password should not contain username");
    }

    // this will send an error message 
    const errorContainer = document.querySelector("password-message");
    errorContainer.innerHTML = errorMessage
    .map((message) => `<span>${message}</span><br/>`)
    .join("");

}

//confirm password validation 

function confirmPassword () {
    password1 = document.getElementById("password").value;
    password2 = document.getElementById("confirmpassword").value;

    if (password1 != password2) {
        document.getElementById("password2-error").innerHTML = 
        "Passwords do not match";
        return false; 
    } else {
        document.getElementById("password2-error").innerHTML = 
        "Passwords match";
        return true;
    }
}

// review button 
function reviewInput() {
    var formcontent = document.getElementById("signup");
    var formoutput = "<table class='output'><tr><th colspan='2'>Review Information Provided:</th></tr>";

    for (var i = 0; i < formcontent.elements.length; i++) {
        var el = formcontent.elements[i];
        var datatype = el.type;
        var name = el.name;
        var value = el.value;

        if (!name) continue;

        switch (datatype) {
            case "checkbox":
                if (el.checked) {
                    formoutput += "<tr><td align='right'>" + name + "</td>";
                    formoutput += "<td class='outputdata'>&#x2713;</td></tr>";
                }
                break;

            case "radio":
                if (el.checked) {
                    formoutput += "<tr><td align='right'>" + name + "</td>";
                    formoutput += "<td class='outputdata'>" + value + "</td></tr>";
                }
                break;

            case "range":
                
                // this will have the slider only shown if it the value is changed from 0 by the user
                if (value !== "0") {
                    formoutput += "<tr><td align='right'>" + name + "</td>";
                    formoutput += "<td class='outputdata'>" + value + "</td></tr>";
                }
                break;

            case "button":
            case "submit":
            case "reset":
                // skip
                break;

            default:
                if (value !== "") {
                    formoutput += "<tr><td align='right'>" + name + "</td>";
                    formoutput += "<td class='outputdata'>" + value + "</td></tr>";
                }
        }
    }

    formoutput += "</table>";
    document.getElementById("showInput").innerHTML = formoutput;
}

// removes users input

function removeReview() {
    document.getElementById("showInput").innerHTML ="";
}
document.getElementById("review").onclick = reviewInput;