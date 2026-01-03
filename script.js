function go(page) {
  window.location.href = page;
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email && password) {
    window.location.href = "home.html";
  } else {
    alert("Enter Gmail and Password");
  }
}
