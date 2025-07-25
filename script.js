const reveals = document.querySelectorAll(".reveal");

function animateSkills() {
  const skills = document.querySelectorAll(".skill");
  skills.forEach(skill => {
    const progress = skill.querySelector(".progress");
    const width = progress.getAttribute('data-width');
    if (width) {
      progress.style.width = '0';
      setTimeout(() => {
        progress.style.width = width;
      }, 300);
    }
  });
}

window.addEventListener("scroll", () => {
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const revealTop = reveals[i].getBoundingClientRect().top;
    const revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {
      reveals[i].classList.add("active");
      if (reveals[i].id === "skills") {
        animateSkills();
      }
    }
  }
});

// Also animate skills on page load in case skills section is visible
window.addEventListener("load", () => {
  animateSkills();
});

// EmailJS form submission handling
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();

emailjs.sendForm('service_Meghana@y27', 'template_megh@y27', this)
  .then(function () {
    alert('Message sent successfully!');
    form.reset();
  }, function (error) {
    alert('Failed to send message. Please try again later.');
    console.error('EmailJS error:', error);
  });
  });
});
