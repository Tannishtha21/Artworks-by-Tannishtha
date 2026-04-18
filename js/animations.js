// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".masonry-item").forEach((item) => {
  observer.observe(item);
});

// Mobile Menu Toggle
const mobileMenuOpenBtn = document.getElementById('mobile-menu-open');
const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuOpenBtn && mobileMenuCloseBtn && mobileMenu) {
  mobileMenuOpenBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('translate-x-full');
    mobileMenu.classList.add('translate-x-0');
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  });

  mobileMenuCloseBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('translate-x-0');
    mobileMenu.classList.add('translate-x-full');
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = ''; // Restore scrolling
  });
}

// Explore Archive Toggle
const exploreArchiveBtn = document.getElementById('explore-archive-btn');
const projectGallery = document.getElementById('project-gallery');

if (exploreArchiveBtn && projectGallery) {
  exploreArchiveBtn.addEventListener('click', () => {
    projectGallery.classList.add('show-all');
    exploreArchiveBtn.parentElement.style.display = 'none'; // hide the button container
  });
}
