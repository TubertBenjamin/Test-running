const btn = document.getElementById('menu-btn');
const overlay = document.getElementById('overlay');
const menu = document.getElementById('mobile-menu');
const counters = document.querySelectorAll('.counter');
let scrollStarted = false;

btn.addEventListener('click', navToggle);
document.addEventListener('scroll', scrollPage);

function navToggle() {
  btn.classList.toggle('open');
  overlay.classList.toggle('overlay-show');
  document.body.classList.toggle('stop-scrolling');
  menu.classList.toggle('show-menu');
}

function scrollPage() {
  const scrollPos = window.scrollY;

  if (scrollPos > 100 && !scrollStarted) {
    countUp();
    scrollStarted = true;
  } else if (scrollPos < 100 && scrollStarted) {
    reset();
    scrollStarted = false;
  }
}

function countUp() {
  counters.forEach((counter) => {
    counter.innerText = '0';

    const updateCounter = () => {
      // Get count target
      const target = +counter.getAttribute('data-target');
      // Get current counter value
      const c = +counter.innerText;

      // Create an increment
      const increment = target / 100;

      // If counter is less than target, add increment
      if (c < target) {
        // Round up and set counter value
        counter.innerText = `${Math.ceil(c + increment)}`;

        setTimeout(updateCounter, 75);
      } else {
        counter.innerText = target;
      }
    };

    updateCounter();
  });
}

function reset() {
  counters.forEach((counter) => (counter.innerHTML = '0'));
}

function verifierFormulaire1 () {

  let password = document.getElementById('password');

  if (password.value.length < 8) {
    password.classList.add('border-danger');
    pwd.classList.remove('invisible');
    password.classList.remove('border-valide');
  } 
  else {
    password.classList.remove('border-danger');
    pwd.classList.add('invisible');
    password.classList.add('border-valide');
  }
  let name = document.getElementById('name');

  if (name.value.length == "") {
    name.classList.add('border-danger');
    name.classList.remove('border-valide')
  } 
  else {
    name.classList.remove('border-danger');
    name.classList.add('border-valide');
  }

  let prénom = document.getElementById('prénom');

  if (prénom.value.length == "") {
    prénom.classList.add('border-danger');
    prénom.classList.remove('border-valide')
  } 
  else {
    prénom.classList.remove('border-danger');
    prénom.classList.add('border-valide');
  }

  let message = document.getElementById('message');

  if (message.value.length == "") {
    message.classList.add('border-danger');
    message.classList.remove('border-valide')
  } 
  else {
    message.classList.remove('border-danger');
    message.classList.add('border-valide');
  }
  let email = document.getElementById('email');

  if (email.value.length > 7) {
    email.classList.add('border-danger');
    email.classList.remove('border-valide')
    alert("please enter email with min 8 caractere");
    
  } 
  else {
    email.classList.remove('border-danger');
    email.classList.add('border-valide');
  }

  
  if(!email.value.includes('@')){
    email.classList.add('border-danger');
    email.classList.remove('border-valide')
    alert("please enter email with  @ caractere");
  } 
  else{
    email.classList.remove('border-danger');
    email.classList.add('border-valide');
  }
  if(!email.value.includes('.')){
    email.classList.add('border-danger');
    email.classList.remove('border-valide')
    alert("please enter email with  . caractere");
  }
  else{
    email.classList.remove('border-danger');
    email.classList.add('border-valide');
  }


  let cocher = document.getElementById('formCheck-1');
  let age =document.getElementById('label')


  if(!cocher.checked){
    age.classList.add('text-danger');
    age.classList.remove('text-valide');
  } else{ if(cocher.checked){
    age.classList.remove('text-danger');
    age.classList.add('text-valide');
  }
}
   
}



function verifierFormulaire2 () {
  let password = document.getElementById('password');

  if (password.value.length < 8) {
    password.classList.add('border-danger');
    pwd.classList.remove('invisible');
  } 
  else {
    password.classList.remove('border-danger');
    password.classList.add('border-valide');
    pwd.classList.add('invisible');
  }
  
  let email = document.getElementById('email');

  if (email.value.length > 7) {
    email.classList.add('border-danger');
    email.classList.remove('border-valide')
    alert("please enter email with min 8 caractere");
    
  } 
  else {
    email.classList.remove('border-danger');
    email.classList.add('border-valide');
  }

  
  if(!email.value.includes('@')){
  email.classList.add('border-danger');
    email.classList.remove('border-valide')
    alert("please enter email with  @ caractere");
  }
  else{
    email.classList.remove('border-danger');
    email.classList.add('border-valide');
  }
  if(!email.value.includes('.')){
    email.classList.add('border-danger');
    email.classList.remove('border-valide')
    alert("please enter email with  . caractere");
  }
  else{
  email.classList.remove('border-danger');
    email.classList.add('border-valide');
  }
}

function verifierFormulaire() {
  inputs = getUserFromSignIn();
  const email = inputs.email;
  const password = inputs.password;
  return verifEmail(email) && verifPassword(password);
}

button = document.querySelector(".btn.btn-primary");
button.addEventListener("click", retrieveUsers);

async function retrieveUsers() {
  if (verifierFormulaire()) {
    const port = "3003";
    const url = "http://localhost:3003/get/user";
    const data = getUserFromSignIn();
    const params = new URLSearchParams(Object.entries(data));

    // requête asynchrone pour recuperer les users
    fetch(`${url}?${params}`)
      .then((response) => {
        if (response.ok) {
          // Response status code is in the 200-299 range
          return response.json();
        } else {
          // Handle non-successful response
          console.error("Request failed with status: " + response.status);
        }
      })
      .then((users) => {
        // Handle the successful response data here

        // TODO1
        console.debug(users);

        // TODO2
        let i =0;
        for (let identifiants  in users){
          console.log("identifiant ["+i+"]  :", users[identifiants]);// +i+ pour concaténer
          i++;
        }

        // TODO3 fonction getUser à compléter
        let myUser = getUser(users);

        // TODO4 fonction processDataUserAccount  à compléter
        if (myUser != null) processDataUserAccount(myUser.email);
      })
      .catch((error) => {
        // Handle network errors and exceptions
        console.error("Fetch error:", error);
      });
  }
}

function getUser(users) {
  // identifiants saisie par l'internaute
  const user_from_SignIn = getUserFromSignIn();
  const _email = user_from_SignIn.email;
  const _password = user_from_SignIn.password;

  // TODO3 à compléter
  for (let j = 0; j < users.length; j++) {
    if (_email === users[j].email && _password === users[j].password) {
      console.log(users[j]);
      return users[j];
    }
  }
  return null;
}

/*
 * return: {email, password}, user  parmis les users
 * reçus du server qui match avec les inputs du formulaire
 */
function getUserFromSignIn() {
  // Access input elements
  inputs = document.getElementsByTagName("input");

  // Store email and password values
  email = inputs[0].value;
  password = inputs[1].value;

  // Return email and password values as an object
  return {
    email: inputs[0].value,
    password: inputs[1].value,
  };
}

function setUserImageProfil(data_of_the_user) {
  //window.location.href = '/';
  // Get the <ul> element inside the navigation
  const ulElement = document.querySelector(".desktop-main-menu ul");

  // Image profil
  // Get the last child <li> element of <ul>
  var lastChild = ulElement.lastElementChild;
  // Create a new list item
  var newListItem = document.createElement("li");
  newListItem.innerHTML = `<a href="#" title="${data_of_the_user.email}"><img src="${data_of_the_user.profil_image}"></a>`;
  // Replace the last <li> with the new <li>
  ulElement.replaceChild(newListItem, lastChild);
  //Append the new <li> element to the <ul>
  ulElement.appendChild(newListItem);

  //Banner Welcome
  const contacClean = document.querySelector(".contact-clean");
  contacClean.innerHTML = `<h2>Welcome ${data_of_the_user.nom}</h2>`;
  //contacClean.style.top='0px';
  const sectionInner_A = document.querySelector(".section-a .section-inner");
  sectionInner_A.style.bottom = "600px";
}

// fonction permettant de requeter les data du fichier
// dataUsers.json et modofier l'image du profil si
// l'email du user est trouvé ds les data.
async function processDataUserAccount(user_email) {
  if (verifierFormulaire()) {
    const port = "3003";
    const url = `http://localhost:${port}/get/user/data/profil`;
    const data = getUserFromSignIn();
    const params = new URLSearchParams(Object.entries(data));

    // requête asynchrone pour récupérer dataUsers.json
    fetch(`${url}?${params}`)
      .then((response) => {

        if (response.ok) {
          return response.json();
        } else {
          console.error("Request failed with status: " + response.status);
        }
      })
      .then((data) => {
        // TODO4
        for (let k = 0; k < data.length; k++) {
          if (data[k].email === user_email) {
            setUserImageProfil(data[k]);
            console.log(data);
            break;
          }
        }
      })
      .catch((error) => {
        console.error("Fetch error:", error);
      });
  }
}
