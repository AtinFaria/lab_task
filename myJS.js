function validateForm() {
    var name = document.forms["jobForm"]["name"].value.trim();
    var email = document.forms["jobForm"]["email"].value.trim();
    var phone = document.forms["jobForm"]["phone"].value.trim();
    var password = document.forms["jobForm"]["password"].value.trim();
    var experience = document.forms["jobForm"]["experience"].value.trim();
    var salary = document.forms["jobForm"]["salary"].value.trim();
    var terms = document.getElementById("terms").checked;

    if (name === "" || email === "" || phone === "" || password === "" ||
        experience === "" || salary === "" || !terms) {
        alert("Please fill out all the fields.");
        return false;
    }
    var nameRegex = /^[A-Za-z ]{3,}$/;
    if (!nameRegex.test(name)) {
        alert("Full Name must be minimum 3 letters.");
        return false;

    var phoneRegex = /^[0-9]{11}$/;
    if (!phoneRegex.test(phone)) {
          alert("Phone number must be exactly 11 digits.");
          return false;
        }
    }
}