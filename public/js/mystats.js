// Code kindly donated by KAI

const signForm = true;

const form = document.getElementById(signForm ? "signupForm" : "loginForm");
const errorMessage = document.getElementById("formError");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  //  errorMessage.textContent = " ";
  const data = Object.fromEntries(new FormData(form).entries());
  const response = await fetch(`/${signForm ? "signup" : "login"}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();

  if (!response.ok) {
    //    errorMessage.textContent = `*${result.error}`;
  } else {
    window.location.href = result.redirectUrl;
  }
});

//AHHHH
/*
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorMessage.textContent = " ";
  const data = Object.fromEntries(new FormData(form).entries());
  const response = await fetch(`/${signForm ? "signup" : "login"}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();

  if (!response.ok) {
    errorMessage.textContent = `*${result.error}`;
  } else {
    window.location.href = result.redirectUrl;
  }
});*/
