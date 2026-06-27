/**
 * Premier Schools Exhibition - Landing Page Javascript
 * Handcrafted Vanilla JS for high performance, premium UI, and WCAG AA compliance.
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // --------------------------------------------------------------------------
  // 1. Hero Dual-Axis Slider
  // --------------------------------------------------------------------------
  const heroSlider = document.getElementById('hero-slider');
  const slides = document.querySelectorAll('.hero-slider__slide');
  const dots = document.querySelectorAll('.hero-slider__dot');
  const prevBtn = document.querySelector('.hero-slider__arrow--prev');
  const nextBtn = document.querySelector('.hero-slider__arrow--next');
  const playPauseBtn = document.getElementById('hero-slider-play-pause');
  
  let currentSlide = 0;
  let slideInterval = null;
  let isPlaying = true;
  const slideDuration = 6000; // 6 seconds

  // Initialize Slider Accessibility
  function updateSliderAccessibility() {
    slides.forEach((slide, idx) => {
      if (idx === currentSlide) {
        slide.classList.add('hero-slider__slide--active');
        slide.setAttribute('aria-hidden', 'false');
      } else {
        slide.classList.remove('hero-slider__slide--active');
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    dots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.add('hero-slider__dot--active');
        dot.setAttribute('aria-selected', 'true');
      } else {
        dot.classList.remove('hero-slider__dot--active');
        dot.setAttribute('aria-selected', 'false');
      }
    });
  }

  function goToSlide(n) {
    currentSlide = (n + slides.length) % slides.length;
    updateSliderAccessibility();
    
    // Announce slide change to Screen Readers
    const activeSlideLabel = slides[currentSlide].getAttribute('aria-label');
    const announcer = document.getElementById('hero-slider');
    if (announcer) {
      announcer.setAttribute('aria-live', 'polite');
    }
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  // Autoplay Logic
  function startAutoplay() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, slideDuration);
  }

  function stopAutoplay() {
    if (slideInterval) clearInterval(slideInterval);
  }

  function togglePlayPause() {
    const playIcon = playPauseBtn.querySelector('.icon-play');
    const pauseIcon = playPauseBtn.querySelector('.icon-pause');
    
    if (isPlaying) {
      stopAutoplay();
      isPlaying = false;
      playPauseBtn.setAttribute('aria-label', 'Start slide rotation');
      playIcon.style.display = 'block';
      pauseIcon.style.display = 'none';
    } else {
      startAutoplay();
      isPlaying = true;
      playPauseBtn.setAttribute('aria-label', 'Pause slide rotation');
      playIcon.style.display = 'none';
      pauseIcon.style.display = 'block';
    }
  }

  // Event Listeners for controls
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); if (isPlaying) startAutoplay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); if (isPlaying) startAutoplay(); });
  
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goToSlide(idx);
      if (isPlaying) startAutoplay();
    });
  });

  if (playPauseBtn) {
    playPauseBtn.addEventListener('click', togglePlayPause);
  }

  // Pause on hover and focus for accessibility
  if (heroSlider) {
    heroSlider.addEventListener('mouseenter', () => { if (isPlaying) stopAutoplay(); });
    heroSlider.addEventListener('mouseleave', () => { if (isPlaying) startAutoplay(); });
    heroSlider.addEventListener('focusin', () => { if (isPlaying) stopAutoplay(); });
    heroSlider.addEventListener('focusout', () => { if (isPlaying) startAutoplay(); });
  }

  // Dual-Axis Swipe Gesture Control (Horizontal + Vertical swiping)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX = 0;
  let touchEndY = 0;

  if (heroSlider) {
    heroSlider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    heroSlider.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      touchEndY = e.changedTouches[0].screenY;
      handleGesture();
    }, { passive: true });
  }

  function handleGesture() {
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    const threshold = 50; // Minimum swipe distance in px

    // Check if horizontal swipe
    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (Math.abs(diffX) > threshold) {
        if (diffX < 0) {
          nextSlide(); // Swiped Left -> next slide
        } else {
          prevSlide(); // Swiped Right -> prev slide
        }
        if (isPlaying) startAutoplay();
      }
    } 
    // Check if vertical swipe
    else {
      if (Math.abs(diffY) > threshold) {
        if (diffY < 0) {
          nextSlide(); // Swiped Up -> next slide
        } else {
          prevSlide(); // Swiped Down -> prev slide
        }
        if (isPlaying) startAutoplay();
      }
    }
  }

  // Keyboard navigation within slider
  if (heroSlider) {
    heroSlider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextSlide();
        if (isPlaying) startAutoplay();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        prevSlide();
        if (isPlaying) startAutoplay();
      }
    });
  }

  // Initialize Autoplay
  startAutoplay();


  // --------------------------------------------------------------------------
  // 2. Logos Marquee Focus/Pause Controller
  // --------------------------------------------------------------------------
  const marqueeContainer = document.getElementById('marquee-container');
  if (marqueeContainer) {
    const tracks = marqueeContainer.querySelectorAll('.marquee-row__track');
    
    // WCAG AA requirement: scrolling content must have controls to pause
    // When keyboard focuses marquee list, pause animation.
    marqueeContainer.addEventListener('focus', () => {
      tracks.forEach(track => track.style.animationPlayState = 'paused');
    });
    
    marqueeContainer.addEventListener('blur', () => {
      tracks.forEach(track => track.style.animationPlayState = 'running');
    });
  }


  // --------------------------------------------------------------------------
  // 3. Choose the School Mobile Swipe Slider
  // --------------------------------------------------------------------------
  const schoolsCarousel = document.getElementById('schools-carousel');
  const schoolsTrack = document.getElementById('schools-track');
  const schoolCards = document.querySelectorAll('.school-card');
  const schoolDots = document.querySelectorAll('.schools-carousel__dot');

  if (schoolsTrack && schoolDots.length > 0) {
    // Detect scrolling of mobile slider to update pagination dots
    schoolsTrack.addEventListener('scroll', () => {
      const scrollPosition = schoolsTrack.scrollLeft;
      const cardWidth = schoolCards[0].offsetWidth + 24; // Card width + gap
      const activeIdx = Math.round(scrollPosition / cardWidth);
      
      schoolDots.forEach((dot, idx) => {
        if (idx === activeIdx) {
          dot.classList.add('schools-carousel__dot--active');
          dot.setAttribute('aria-selected', 'true');
        } else {
          dot.classList.remove('schools-carousel__dot--active');
          dot.setAttribute('aria-selected', 'false');
        }
      });
    });

    // Make dot indicators clickable for easy navigation
    schoolDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        const cardWidth = schoolCards[0].offsetWidth + 24;
        schoolsTrack.scrollTo({
          left: idx * cardWidth,
          behavior: 'smooth'
        });
      });
    });
  }


  // --------------------------------------------------------------------------
  // 4. Exhibition Highlights Slider (Touch / Swipe drag enabled)
  // --------------------------------------------------------------------------
  const exhibitionSlider = document.getElementById('exhibition-slider');
  const exhibitionTrack = document.getElementById('exhibition-track');
  const highlightCards = document.querySelectorAll('.highlight-card');
  const exPrevBtn = document.querySelector('.exhibition-slider__arrow--prev');
  const exNextBtn = document.querySelector('.exhibition-slider__arrow--next');
  const exDotsContainer = document.querySelector('.exhibition-slider__dots');

  let exCurrentPage = 0;
  let itemsPerPage = 1; // Default mobile

  // Recalculate columns visible depending on screen width
  function getItemsPerPage() {
    const width = window.innerWidth;
    if (width >= 992) return 3; // Desktop
    if (width >= 768) return 2; // Tablet
    return 1; // Mobile
  }

  function setupExhibitionDots() {
    itemsPerPage = getItemsPerPage();
    const totalPages = highlightCards.length - itemsPerPage + 1;
    
    // Clear old dots
    exDotsContainer.innerHTML = '';
    
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('button');
      dot.className = `exhibition-slider__dot ${i === exCurrentPage ? 'exhibition-slider__dot--active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', i === exCurrentPage ? 'true' : 'false');
      dot.setAttribute('aria-label', `Page ${i + 1}`);
      dot.addEventListener('click', () => {
        goExPage(i);
      });
      exDotsContainer.appendChild(dot);
    }
    
    // Adjust slide position in case size changed
    goExPage(Math.min(exCurrentPage, totalPages - 1));
  }

  function goExPage(page) {
    itemsPerPage = getItemsPerPage();
    const totalPages = highlightCards.length - itemsPerPage + 1;
    exCurrentPage = Math.max(0, Math.min(page, totalPages - 1));
    
    // Calculate translate percentage
    const cardWidth = highlightCards[0].offsetWidth;
    const gap = 24; // CSS gap spacing
    const translateAmount = exCurrentPage * (cardWidth + gap);
    
    exTrack.style.transform = `translateX(-${translateAmount}px)`;
    
    // Update dots state
    const exDots = exDotsContainer.querySelectorAll('.exhibition-slider__dot');
    exDots.forEach((dot, idx) => {
      if (idx === exCurrentPage) {
        dot.classList.add('exhibition-slider__dot--active');
        dot.setAttribute('aria-selected', 'true');
      } else {
        dot.classList.remove('exhibition-slider__dot--active');
        dot.setAttribute('aria-selected', 'false');
      }
    });
  }

  if (exhibitionTrack && highlightCards.length > 0) {
    // Initialize slider pagination
    setupExhibitionDots();
    window.addEventListener('resize', setupExhibitionDots);

    if (exNextBtn) {
      exNextBtn.addEventListener('click', () => {
        goExPage(exCurrentPage + 1);
      });
    }

    if (exPrevBtn) {
      exPrevBtn.addEventListener('click', () => {
        goExPage(exCurrentPage - 1);
      });
    }

    // Touch Swipe Drag Controller
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let isDragging = false;

    exhibitionSlider.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
      exTrack.style.transition = 'none'; // Disable transition during drag
      
      const matrix = new DOMMatrix(window.getComputedStyle(exTrack).transform);
      prevTranslate = matrix.m41;
    }, { passive: true });

    exhibitionSlider.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const currentX = e.touches[0].clientX;
      const diffX = currentX - startX;
      currentTranslate = prevTranslate + diffX;
      
      // Add slight resistance at bounds
      const cardWidth = highlightCards[0].offsetWidth;
      const gap = 24;
      const maxTranslate = -((highlightCards.length - itemsPerPage) * (cardWidth + gap));
      
      if (currentTranslate > 0) {
        currentTranslate = currentTranslate / 3;
      } else if (currentTranslate < maxTranslate) {
        currentTranslate = maxTranslate + (currentTranslate - maxTranslate) / 3;
      }
      
      exTrack.style.transform = `translateX(${currentTranslate}px)`;
    }, { passive: true });

    exhibitionSlider.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      isDragging = false;
      exTrack.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
      
      // Determine nearest page to snap
      const cardWidth = highlightCards[0].offsetWidth;
      const gap = 24;
      const step = cardWidth + gap;
      
      const approxPage = -currentTranslate / step;
      let snapPage = Math.round(approxPage);
      
      // Prevent over-scroll
      const totalPages = highlightCards.length - itemsPerPage + 1;
      snapPage = Math.max(0, Math.min(snapPage, totalPages - 1));
      
      goExPage(snapPage);
    });
  }


  // --------------------------------------------------------------------------
  // 5. Visitor Registration Form Validation
  // --------------------------------------------------------------------------
  const registrationForm = document.getElementById('registration-form');
  const statusMessage = document.getElementById('form-status-message');

  if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clear status message
      statusMessage.textContent = '';
      statusMessage.className = 'form-status';

      // Gather input nodes
      const parentNameInput = document.getElementById('parent-name');
      const emailInput = document.getElementById('email');
      const phoneInput = document.getElementById('phone');
      const gradeSelect = document.getElementById('grade');

      let isValid = true;

      // 1. Parent Name Validation
      if (!parentNameInput.value.trim()) {
        showError(parentNameInput, 'parent-name-error', 'Full Name is required');
        isValid = false;
      } else {
        clearError(parentNameInput, 'parent-name-error');
      }

      // 2. Email Validation
      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailInput.value.trim()) {
        showError(emailInput, 'email-error', 'Email Address is required');
        isValid = false;
      } else if (!emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, 'email-error', 'Please enter a valid email address');
        isValid = false;
      } else {
        clearError(emailInput, 'email-error');
      }

      // 3. Phone Number Validation
      const phonePattern = /^[6-9]\d{9}$/; // Standard Indian Mobile Number (10 digits starting with 6-9)
      const rawPhone = phoneInput.value.replace(/\s+/g, '').replace(/-/g, ''); // strip spaces/dashes
      
      if (!phoneInput.value.trim()) {
        showError(phoneInput, 'phone-error', 'Mobile number is required');
        isValid = false;
      } else if (!phonePattern.test(rawPhone)) {
        showError(phoneInput, 'phone-error', 'Enter a valid 10-digit mobile number (e.g. 9876543210)');
        isValid = false;
      } else {
        clearError(phoneInput, 'phone-error');
      }

      // 4. Grade Select Validation
      if (!gradeSelect.value) {
        showError(gradeSelect, 'grade-error', 'Please select a grade');
        isValid = false;
      } else {
        clearError(gradeSelect, 'grade-error');
      }

      if (isValid) {
        // Success execution Simulation
        statusMessage.textContent = 'Generating Entry Pass... Please wait.';
        statusMessage.classList.add('form-status--success');
        
        // Disable submission button
        const submitBtn = registrationForm.querySelector('.form-submit');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing...';

        setTimeout(() => {
          // Success Response simulation
          statusMessage.innerHTML = '&#10004; Registration Successful! Your Free Entry Pass has been sent to your email and mobile.';
          statusMessage.classList.add('form-status--success');
          
          // Clear Form Fields
          registrationForm.reset();
          submitBtn.disabled = false;
          submitBtn.textContent = 'Generate My Free Pass';
        }, 1500);
      } else {
        statusMessage.textContent = 'Please correct the errors before submitting.';
        statusMessage.classList.add('form-status--error');
      }
    });

    // Helper functions for showing/clearing form field errors
    function showError(inputElement, errorId, message) {
      inputElement.classList.add('form-input--error');
      inputElement.setAttribute('aria-invalid', 'true');
      const errorMsgNode = document.getElementById(errorId);
      errorMsgNode.textContent = message;
    }

    function clearError(inputElement, errorId) {
      inputElement.classList.remove('form-input--error');
      inputElement.setAttribute('aria-invalid', 'false');
      const errorMsgNode = document.getElementById(errorId);
      errorMsgNode.textContent = '';
    }

    // Dynamic clean up on typing
    const formFields = registrationForm.querySelectorAll('.form-input');
    formFields.forEach(field => {
      field.addEventListener('input', () => {
        if (field.classList.contains('form-input--error')) {
          field.classList.remove('form-input--error');
          const errorSpan = document.getElementById(`${field.id}-error`);
          if (errorSpan) errorSpan.textContent = '';
        }
      });
    });
  }
});
