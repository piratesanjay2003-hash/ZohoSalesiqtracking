// Form validation
document.getElementById("webform1032975000000431016").addEventListener("submit", function (e) {
  let firstName = document.getElementById("First_Name").value.trim();
  let lastName = document.getElementById("Last_Name").value.trim();
  let email = document.getElementById("Email").value.trim();
  let phone = document.getElementById("Phone").value.trim();

  if (!firstName || !lastName || !email || !phone) {
    alert("Please fill all required fields.");
    e.preventDefault();
    return false;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    e.preventDefault();
    return false;
  }

  let phonePattern = /^[0-9]{10}$/;
  if (!phone.match(phonePattern)) {
    alert("Please enter a valid 10-digit phone number.");
    e.preventDefault();
    return false;
  }

  alert("Form submitted successfully!");
});

// Fade-in effect on scroll
const fadeElements = document.querySelectorAll(".fade-in");

function checkFade() {
  let triggerBottom = window.innerHeight * 0.9;
  fadeElements.forEach((el) => {
    let boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add("visible");
    } else {
      el.classList.remove("visible");
    }
  });
}

window.addEventListener("scroll", checkFade);
window.addEventListener("load", checkFade);
