// ================================
// Optimization Crash Course - JavaScript
// ================================

// Theme Management
function initTheme() {
  const theme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeToggle(theme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeToggle(newTheme);
}

function updateThemeToggle(theme) {
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.textContent = theme === 'light' ? '🌙 Dark' : '☀️ Light';
  }
}

// Collapsible Sections
function initCollapsibles() {
  const collapsibles = document.querySelectorAll('.collapsible-header');
  
  collapsibles.forEach(header => {
    header.addEventListener('click', function() {
      const collapsible = this.parentElement;
      collapsible.classList.toggle('active');
      
      // Close other collapsibles (optional - comment out for multi-open)
      // const allCollapsibles = document.querySelectorAll('.collapsible');
      // allCollapsibles.forEach(c => {
      //   if (c !== collapsible) c.classList.remove('active');
      // });
    });
  });
}

// Smooth Scrolling for Anchor Links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Progress Tracking
function initProgressTracking() {
  const savedProgress = JSON.parse(localStorage.getItem('courseProgress') || '{}');
  
  // Mark completed sections
  Object.keys(savedProgress).forEach(sectionId => {
    if (savedProgress[sectionId]) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.classList.add('completed');
      }
    }
  });
}

function markSectionComplete(sectionId) {
  const progress = JSON.parse(localStorage.getItem('courseProgress') || '{}');
  progress[sectionId] = true;
  localStorage.setItem('courseProgress', JSON.stringify(progress));
  
  const element = document.getElementById(sectionId);
  if (element) {
    element.classList.add('completed');
  }
}

function resetProgress() {
  if (confirm('Are you sure you want to reset all progress?')) {
    localStorage.removeItem('courseProgress');
    location.reload();
  }
}

// Search Functionality
function initSearch() {
  const searchInput = document.getElementById('search-input');
  if (!searchInput) return;
  
  searchInput.addEventListener('input', function(e) {
    const query = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (text.includes(query)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// Table of Contents - Highlight Active Section
function initTOC() {
  const sections = document.querySelectorAll('h2[id], h3[id]');
  const tocLinks = document.querySelectorAll('.toc a');
  
  if (sections.length === 0 || tocLinks.length === 0) return;
  
  function highlightTOC() {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const scrollPos = window.pageYOffset + 100;
      
      if (scrollPos >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    
    tocLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', highlightTOC);
  highlightTOC();
}

// Render LaTeX with KaTeX
function renderMath() {
  // Render display math ($$...$$)
  const displayMath = document.querySelectorAll('.math-display');
  displayMath.forEach(element => {
    try {
      katex.render(element.textContent, element, {
        displayMode: true,
        throwOnError: false
      });
    } catch (e) {
      console.error('KaTeX error:', e);
    }
  });
  
  // Render inline math ($...$)
  const inlineMath = document.querySelectorAll('.math-inline');
  inlineMath.forEach(element => {
    try {
      katex.render(element.textContent, element, {
        displayMode: false,
        throwOnError: false
      });
    } catch (e) {
      console.error('KaTeX error:', e);
    }
  });
}

// Mobile Menu Toggle
function initMobileMenu() {
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const nav = document.querySelector('.site-nav');
  
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }
}

// Expand All / Collapse All Proofs
function expandAllProofs() {
  const collapsibles = document.querySelectorAll('.collapsible');
  collapsibles.forEach(c => c.classList.add('active'));
}

function collapseAllProofs() {
  const collapsibles = document.querySelectorAll('.collapsible');
  collapsibles.forEach(c => c.classList.remove('active'));
}

// Print Functionality - Expand all before printing
function preparePrint() {
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.collapsible').forEach(c => {
      c.classList.add('printing');
      c.classList.add('active');
    });
  });
  
  window.addEventListener('afterprint', () => {
    document.querySelectorAll('.collapsible.printing').forEach(c => {
      c.classList.remove('printing');
      c.classList.remove('active');
    });
  });
}

// Add Fade-in Animation on Scroll
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, {
    threshold: 0.1
  });
  
  document.querySelectorAll('.card, .definition-box, .theorem-box, .example-box').forEach(el => {
    observer.observe(el);
  });
}

// Copy Code to Clipboard
function initCodeCopy() {
  document.querySelectorAll('pre code').forEach(block => {
    const button = document.createElement('button');
    button.className = 'copy-btn';
    button.textContent = 'Copy';
    button.style.cssText = `
      position: absolute;
      top: 8px;
      right: 8px;
      padding: 4px 12px;
      background: var(--primary);
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.85rem;
    `;
    
    const pre = block.parentElement;
    pre.style.position = 'relative';
    pre.appendChild(button);
    
    button.addEventListener('click', async () => {
      await navigator.clipboard.writeText(block.textContent);
      button.textContent = 'Copied!';
      setTimeout(() => button.textContent = 'Copy', 2000);
    });
  });
}

// Initialize Everything on DOM Load
document.addEventListener('DOMContentLoaded', function() {
  initTheme();
  initCollapsibles();
  initSmoothScroll();
  initProgressTracking();
  initSearch();
  initTOC();
  initMobileMenu();
  preparePrint();
  initScrollAnimations();
  initCodeCopy();
  
  // Render math if KaTeX is available
  if (typeof katex !== 'undefined') {
    renderMath();
  }
  
  console.log('Optimization Crash Course initialized! 🚀');
});

// Utility Functions
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Export functions for global use
window.toggleTheme = toggleTheme;
window.expandAllProofs = expandAllProofs;
window.collapseAllProofs = collapseAllProofs;
window.markSectionComplete = markSectionComplete;
window.resetProgress = resetProgress;
window.scrollToTop = scrollToTop;
