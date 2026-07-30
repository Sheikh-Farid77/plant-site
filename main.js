

function quizMaker() {
  let sun = document.getElementById("sun").value;
  let care = document.getElementById("care").value;
  let pet = document.getElementById("pet").value;

  if (sun === "" || care === "") {
    alert("Please input information");
    return;
  }

  let result = "";

  if (sun === "low" && care === "easy") {
    result = "Peace lily is your best choice";
  } else {
    result = "Snake plant is your best choice";
  }

  document.getElementById("result").innerText = result;
}
const form = document.getElementById("form");
   form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
        form.classList.add('was-validated')
      } else
      alert('Submitted')

      
    }, false)

let cart = 0;

function handleCart(event) {
  event.preventDefault();

  cart++;
  document.getElementById("item").textContent = cart;
}
console.log(cart)