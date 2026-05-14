var phoneNumber = document.getElementById('phone-number');
var submit = document.getElementById('register');

submit.addEventListener('click', validation)

function validation () {
    if (phoneNumber.value.length != 11) {
        alert('شماره تماس اشتباه می باشد')
        return
    }
    alert('با موفقیت وارد شدید')
    MyURL = document.URL = "../pages/code.html";
    window.open( MyURL , '_blank');
}