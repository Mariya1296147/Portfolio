/**
 * Mariya Islam — Developer Portfolio Interactive Logic
 * Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Current Year in Footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Typing Animation for Developer Roles (Aligned strictly to CV)
  const roles = [
    'Full-Stack Java Applications.',
    'Spring Boot & RESTful APIs.',
    'Responsive Angular & Web UIs.',
    'Oracle 19c & PostgreSQL Databases.'
  ];
  const typedElement = document.getElementById('typed-role');

  if (typedElement) {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typeEffect = () => {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typedElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typedElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let typingSpeed = isDeleting ? 42 : 75;

      if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 1800; // Pause at end of phrase
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 350;
      }

      setTimeout(typeEffect, typingSpeed);
    };

    typeEffect();
  }

  // 3. Navbar Scroll Elevation & Back-to-Top Visibility
  const navbar = document.getElementById('mainNav');
  const backToTopBtn = document.getElementById('backToTop');

  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 30);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 400);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Close Mobile Navbar Automatically on Link Click
  const navLinks = document.querySelectorAll('#navbarContent .nav-link');
  const navbarCollapse = document.getElementById('navbarContent');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // 5. Scroll Reveal Animation via IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('in-view'));
  }

  // 6. Project Category Filtering
  const filterButtons = document.querySelectorAll('.btn-filter');
  const projectItems = document.querySelectorAll('.project-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-filter');

      projectItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        if (selectedCategory === 'all' || itemCategory === selectedCategory) {
          item.classList.remove('d-none');
        } else {
          item.classList.add('d-none');
        }
      });
    });
  });

 

  // 7. Contact Form Validation & AJAX Email Submission
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {

    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );

    if (submitButton) {

      contactForm.addEventListener('submit', async (event) => {

        // Prevent page reload and email client opening
        event.preventDefault();

        // Validate form
        contactForm.classList.add('was-validated');

        if (!contactForm.checkValidity()) {
          return;
        }

        // Save original button text
        const originalButtonHTML = submitButton.innerHTML;

        // Prevent multiple submissions
        submitButton.disabled = true;
        submitButton.innerHTML =
          '<i class="bi bi-hourglass-split me-2"></i>Sending...';

        try {

          // Collect all form data
          const formData = Object.fromEntries(
            new FormData(contactForm).entries()
          );

          // Submit message using FormSubmit AJAX API
          const response = await fetch(
            'https://formsubmit.co/ajax/mariyaahsan75@gmail.com',
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
              },
              body: JSON.stringify(formData)
            }
          );

          // Read server response
          const rawResponse = await response.text();

          let result;

          try {
            result = JSON.parse(rawResponse);
          } catch {
            throw new Error(
              'Invalid server response: ' + rawResponse
            );
          }

          // Debug information
          console.log('HTTP Status:', response.status);
          console.log('FormSubmit Response:', result);

          // Verify successful submission
          const isSuccess =
            result.success === true ||
            String(result.success).toLowerCase() === 'true';

          if (!response.ok || !isSuccess) {
            throw new Error(
              result.message || 'Message submission failed.'
            );
          }

          // Success: Reset form
          contactForm.reset();
          contactForm.classList.remove('was-validated');

          // Show success inside button only
          submitButton.innerHTML =
            '<i class="bi bi-check-circle-fill me-2"></i>Message Sent Successfully!';

          // Restore button after 3 seconds
          setTimeout(() => {
            submitButton.innerHTML = originalButtonHTML;
            submitButton.disabled = false;
          }, 3000);

          console.log('Message submitted successfully.');

        } catch (error) {

          // Show actual error
          console.error('Contact Form Error:', error);

          alert(
            'Message could not be sent: ' + error.message
          );

          // Restore button
          submitButton.innerHTML = originalButtonHTML;
          submitButton.disabled = false;

        }

      });

    }

  }

  }

  );
