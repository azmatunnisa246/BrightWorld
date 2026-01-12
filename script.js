// feedback and quries page javascript
let rating = "";

// ===== RATING SELECT =====
$(".rating span").click(function () {
  $(".rating span").removeClass("active");
  $(this).addClass("active");
  rating = $(this).data("value");
  $("#feedbackError").hide();
});

// ===== FEEDBACK FORM =====
$("#feedbackForm").submit(function (e) {
  e.preventDefault();

  $("#feedbackError").hide();
  $("#feedbackSuccess").hide();

  if ($("#name").val().trim() === "") {
    $("#feedbackError").text("Please enter your name").show();
    return;
  }

  if ($("#email").val().trim() === "") {
    $("#feedbackError").text("Please enter your email").show();
    return;
  }

  if ($("#message").val().trim() === "") {
    $("#feedbackError").text("Please write your feedback").show();
    return;
  }

  if (rating === "") {
    $("#feedbackError").text("Please select a rating").show();
    return;
  }

  // ✅ SUCCESS
  $("#feedbackSuccess").show();

  // reset
  this.reset();
  rating = "";
  $(".rating span").removeClass("active");

  // redirect after 1.5 sec
   // Direct redirect
  window.location.href = "thanku.html";
});

// ===== QUERY CARD =====
function selectCard(card, title) {
  document.querySelectorAll(".query-card").forEach(c => c.classList.remove("active"));
  card.classList.add("active");

  document.getElementById("queryTitle").innerText = title;
  document.getElementById("queryBox").classList.add("show");
}

// ===== QUERY FORM =====
function submitQuery(e) {
  e.preventDefault();

  const title = document.getElementById("queryTitle").innerText.trim();
  const text = document.getElementById("queryText").value.trim();

  $("#queryError").hide();

  if (title === "") {
    $("#queryError").text("Please select a category").show();
    return;
  }

  if (text === "") {
    $("#queryError").text("Please describe your query").show();
    return;
  }

  alert("Your query has been sent successfully!");
  document.getElementById("queryText").value = "";
}

function setTheme(theme) {
  document.body.className = "theme-" + theme;
  document.getElementById("themeCard").className =
    "theme-card theme-" + theme;
}
const items = document.querySelectorAll('.item');
const viewer = document.getElementById('viewer');
const viewImg = document.getElementById('viewImg');

items.forEach(item => {
  item.addEventListener('mousemove', e => {
    const r = item.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    item.style.transform = `rotateY(${x / 18}deg) rotateX(${-y / 18}deg)`;
  });
  item.addEventListener('mouseleave', () => item.style.transform = 'rotateY(0) rotateX(0)');
  item.addEventListener('click', () => {
    viewImg.src = item.querySelector('img').src;
    viewer.classList.add('active');
  });
});
// contactform javascript
document.getElementById("send-btn").addEventListener("click", function () {

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const msg = document.getElementById("form-msg");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  msg.innerText = "";
  msg.style.color = "";

  // NAME
  if (name.value.trim() === "") {
    showError("❌ Please enter your name");
    name.focus();
    return;
  }
  if (name.value.trim().length < 3) {
    showError("❌ Name must be at least 3 characters");
    name.focus();
    return;
  }

  // EMAIL
  if (email.value.trim() === "") {
    showError("❌ Please enter your email");
    email.focus();
    return;
  }
  if (!emailPattern.test(email.value.trim())) {
    showError("❌ Invalid email format");
    email.focus();
    return;
  }

  // MESSAGE
  if (message.value.trim() === "") {
    showError("❌ Please write your message");
    message.focus();
    return;
  }
  if (message.value.trim().length < 10) {
    showError("❌ Message must be at least 10 characters");
    message.focus();
    return;
  }

   // Direct redirect
  window.location.href = "feedback.html";
});

function showError(text){
  const msg = document.getElementById("form-msg");
  msg.style.color = "#ff6a00";
  msg.innerText = text;
}


$(document).ready(function () {

  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    let valid = true;
    $(".error").text("");

    if ($("#name").val().trim() === "") {
      $("#name").next(".error").text("Name is required");
      valid = false;
    }

    if ($("#email").val().trim() === "") {
      $("#email").next(".error").text("Email is required");
      valid = false;
    }

    if ($("#phone").val().trim() === "") {
      $("#phone").next(".error").text("Mobile number is required");
      valid = false;
    }

    if ($("#message").val().trim() === "") {
      $("#message").next(".error").text("Message is required");
      valid = false;
    }

    // ✅ SAB SAHI HAI
    if (valid) {
      alert("Form submitted successfully!");
      this.reset();

      // ⏳ 1.5 sec baad thank you page
      setTimeout(function () {
        window.location.href = "/thanku.html";
      }, 1500);
    }
  });

});
//  checkout page javascript
function placeOrder(e) {
  e.preventDefault();

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let cart = JSON.parse(localStorage.getItem("cart")) || [];



  let data = {
    name: document.querySelectorAll(".checkout-form-input")[0].value,
    phone: document.querySelectorAll(".checkout-form-input")[1].value,
    address: document.querySelectorAll(".checkout-form-textarea")[0].value,
    notes: document.querySelectorAll(".checkout-form-textarea")[1].value,
    items: cart,
    date: new Date().toLocaleString()
  };

  orders.push(data);
  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.removeItem("cart");

  window.location = "success.html";
}

