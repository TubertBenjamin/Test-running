const myServerUrl = "http://127.0.0.1:3004/signIn";
const urlServerMock = "https://75f0e416-402f-4c44-ab46-831e2147361c.mock.pstmn.io";
  var smalls = document.querySelectorAll("small");

function SendForm() {
  var inputs = document.getElementsByTagName("input");
  // Retrieve email and password values from the form
  var email = inputs[0];
  var password = inputs[1];


  // iteration sur les inputs
  if (verifEmail(email) && verifPass(password)) {
    // Make a fetch request with email and password
    // fetch data to the my server http://127.0.0.1:3004/signIn
    fetch(`${myServerUrl}?email=${email.value}&password=${password.value}`)
      .then((response) => {
        return response.json(); // Parse response as JSON
      })
      .then((data) => {
        //tester la presence de la clef status
        if ("status" in data) {
          // TODO 2
          smalls[1].classList.remove("invisible");
        } else {
          // TODO 2
          showUserData(data);
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
    // remove the classe invisible of small[1]
  }
}
function verifPass(_password) {
  if (_password.value.length < 8) {
    alert("il faut un pass de 8 char au niminmum");
    // TODO 1
    _password.style.borderColor = "red";
    smalls[0].classList.remove("invisible");
    return false;
  } else {
    // TODO 1
    _password.style.borderColor = "green";
    smalls[0].classList.add("invisible");
    return true;
  }
}

function verifEmail(_email) {
  let isValide = true;
  // taille email <7
  if (_email.value.length < 7) {
    alert("please enter email with min 8 caractere");
    _email.style.borderColor = "red";
    return !isValide;
  }
    if (_email.value[i] == "@") {
      _email.style.borderColor = "green";
      return isValide;
    }else{
      alert("please enter email with  @ caractere");
      _email.style.borderColor="red";
    }
  if(!_email.value.includes('.')){
      alert("please enter email with . caractere");
      _email.style.borderColor="red";
  }else{
      _email.style.borderColor="green";
      return isValide;
    }
}