document.addEventListener('DOMContentLoaded', () => {
  
  // --- Theme Toggle Setup ---
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  
  // Set initial theme
  document.documentElement.setAttribute('data-theme', storedTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // --- Sticky Navigation Header ---
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('nav a');
  
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Auto-active nav link based on scroll position
    let current = '';
    const sections = document.querySelectorAll('section, header');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run initially

  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('nav');
  const mobileMenuIcon = mobileMenuBtn.querySelector('i');

  mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Change icon between bars and times (close)
    if (nav.classList.contains('active')) {
      mobileMenuIcon.classList.remove('fa-bars');
      mobileMenuIcon.classList.add('fa-times');
    } else {
      mobileMenuIcon.classList.remove('fa-times');
      mobileMenuIcon.classList.add('fa-bars');
    }
  });

  // Close mobile menu when clicking nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      mobileMenuIcon.classList.remove('fa-times');
      mobileMenuIcon.classList.add('fa-bars');
    });
  });

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once shown to prevent repeat animation unless wanted
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Portfolio Category Filter ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons and add to clicked
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          item.style.animation = 'fadeIn 0.5s ease-in-out forwards';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // --- Testimonial Slider ---
  const testimonials = document.querySelectorAll('.testimonial-item');
  const dotsContainer = document.getElementById('slider-dots');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let currentSlide = 0;
  let slideInterval;

  // Generate indicator dots dynamically
  testimonials.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.dot');

  const updateSlideClasses = () => {
    testimonials.forEach((item, idx) => {
      item.classList.remove('active');
      dots[idx].classList.remove('active');
      if (idx === currentSlide) {
        item.classList.add('active');
        dots[idx].classList.add('active');
      }
    });
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % testimonials.length;
    updateSlideClasses();
  };

  const prevSlide = () => {
    currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
    updateSlideClasses();
  };

  const goToSlide = (idx) => {
    currentSlide = idx;
    updateSlideClasses();
    resetSlideTimer();
  };

  const startSlideTimer = () => {
    slideInterval = setInterval(nextSlide, 6000);
  };

  const resetSlideTimer = () => {
    clearInterval(slideInterval);
    startSlideTimer();
  };

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetSlideTimer();
    });
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetSlideTimer();
    });
  }

  // Initialize Slider if elements exist
  if (testimonials.length > 0) {
    updateSlideClasses();
    startSlideTimer();
  }

  // --- Contact Form Handling ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      
      if (!name || !email || !message) {
        showStatus('Harap isi semua kolom wajib!', 'error');
        return;
      }
      
      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showStatus('Format email tidak valid!', 'error');
        return;
      }
      
      // Simulate form submission
      showStatus('Mengirim pesan Anda...', 'success');
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
      
      setTimeout(() => {
        showStatus('Terima kasih! Pesan Anda telah berhasil dikirim. Kami akan segera menghubungi Anda.', 'success');
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Kirim Pesan <i class="fas fa-paper-plane"></i>';
        
        // Remove status after 5 seconds
        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 5000);
      }, 1500);
    });
  }

  // --- Newsletter Form ---
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const email = emailInput.value.trim();
      
      if (email) {
        alert(`Terima kasih telah berlangganan dengan email: ${email}`);
        newsletterForm.reset();
      }
    });
  }

  const showStatus = (msg, type) => {
    formStatus.textContent = msg;
    formStatus.className = 'form-status'; // Reset classes
    formStatus.classList.add(type);
    formStatus.style.display = 'block';
  };

  // Set initial scroll trigger just in case
  setTimeout(handleScroll, 100);
});
