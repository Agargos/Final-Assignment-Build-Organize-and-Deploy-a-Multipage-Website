// Interactive button on Home Page
document.getElementById("magicBtn")?.addEventListener("click", () => {
  alert("Hello! You clicked the magic button 🎉");
});

// Contact form validation
document.getElementById("contactForm")?.addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    alert("Thank you, " + name + "! Your message has been sent.");
  } else {
    alert("Please fill out all fields.");
  }
});
