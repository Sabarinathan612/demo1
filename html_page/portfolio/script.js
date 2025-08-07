document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const msg = document.getElementById("form-msg");
  msg.style.color = "lightgreen";
  msg.textContent = "Thanks for reaching out!";
  this.reset();
});

window.addEventListener("scroll", () => {
  document.querySelectorAll(".fade-up").forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      section.classList.add("visible");
    }
  });
});
