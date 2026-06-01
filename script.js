// Theme Management
const themeToggleBtn = document.getElementById('theme-toggle');
const bodyEl = document.body;

// Retrieve saved theme or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
bodyEl.setAttribute('data-theme', savedTheme);

themeToggleBtn.addEventListener('click', () => {
  const currentTheme = bodyEl.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  bodyEl.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  // Subtle animation on theme toggle
  bodyEl.style.transition = 'background-color 0.5s ease, color 0.5s ease, border-color 0.5s ease';
});

// Scroll Progress Indicator Fallback (for Firefox and older browsers)
const scrollProgress = document.getElementById('scroll-progress');

if (!CSS.supports('animation-timeline', 'scroll()')) {
  const updateScrollProgress = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolledAmt = window.scrollY;
    
    if (scrollableHeight > 0) {
      const progressRatio = scrolledAmt / scrollableHeight;
      scrollProgress.style.transform = `scaleX(${progressRatio})`;
    } else {
      scrollProgress.style.transform = 'scaleX(0)';
    }
  };

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', updateScrollProgress, { passive: true });
  updateScrollProgress(); // Initial check
}

// Scroll Entry/Exit Animations Fallback (Intersection Observer)
if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
  // Add CSS styles programmatically if fallback is needed, so elements are initially hidden
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @media (prefers-reduced-motion: no-preference) {
      .scroll-reveal:not(.animated) {
        opacity: 0;
        transform: translateY(30px) scale(0.98);
        transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .scroll-reveal.animated {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  `;
  document.head.appendChild(styleSheet);

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // Trigger slightly before element reaches bottom of viewport
    threshold: 0.05
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        // Optional: stop observing once animated to avoid re-triggering
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.scroll-reveal').forEach((el) => {
    observer.observe(el);
  });
}

// Print/PDF Action Trigger
const printBtn = document.getElementById('print-resume');
printBtn.addEventListener('click', () => {
  window.print();
});

// Copy Email Utility
const copyEmailBtn = document.getElementById('copy-email-btn');
const emailAddressVal = document.getElementById('email-address').textContent;

copyEmailBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(emailAddressVal)
    .then(() => {
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'Copied!';
      copyEmailBtn.style.borderColor = 'var(--accent)';
      copyEmailBtn.style.color = 'var(--accent)';
      
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
        copyEmailBtn.style.borderColor = '';
        copyEmailBtn.style.color = '';
      }, 2000);
    })
    .catch((err) => {
      console.error('Failed to copy text: ', err);
    });
});

// Dynamic Active Link Navigation on Scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-item');

const highlightNav = () => {
  const scrollY = window.scrollY;
  
  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 120; // offset header height
    const sectionId = current.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navItems.forEach((item) => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${sectionId}`) {
          item.classList.add('active');
        }
      });
    }
  });
};

window.addEventListener('scroll', highlightNav, { passive: true });
