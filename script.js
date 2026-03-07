/* ============================================================
   script.js – Suchismita Swain Portfolio
   ============================================================ */

'use strict';

// ── Theme Toggle ──────────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
});

// ── Navbar Scroll Effect ──────────────────────────────────────
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = scrollY;
});

// ── Active nav link highlighting ──────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// ── Hamburger Menu ────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  navLinksEl.classList.toggle('mobile-open', isOpen);
});

navLinksEl.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    navLinksEl.classList.remove('mobile-open');
  });
});

// ── Typing Effect ─────────────────────────────────────────────
const typedEl = document.getElementById('typedText');
const phrases = [
  'Trust & Safety Specialist',
  'Content Moderator',
  'Editorial Quality Analyst',
  'Policy Enforcement Expert',
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeTimer;

function type() {
  const currentPhrase = phrases[phraseIndex];
  if (isDeleting) {
    typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 50 : 80;

  if (!isDeleting && charIndex === currentPhrase.length) {
    delay = 2200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  typeTimer = setTimeout(type, delay);
}

type();

// ── Scroll-triggered Animations (IntersectionObserver) ────────
const animatedEls = document.querySelectorAll('.fade-up, .fade-left, .fade-right');

const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.style.getPropertyValue('--delay') || '0s';
      setTimeout(() => {
        el.classList.add('in-view');
      }, parseFloat(delay) * 1000);

      // Animate skill bars
      el.querySelectorAll('.skill-bar[data-width]').forEach(bar => {
        const fill = bar.querySelector('.skill-bar-fill');
        if (fill) {
          fill.style.width = bar.getAttribute('data-width') + '%';
        }
      });

      // Animate edu score bars
      el.querySelectorAll('.edu-score-fill[data-width]').forEach(fill => {
        fill.style.width = fill.getAttribute('data-width') + '%';
      });
    }
  });
}, observerOptions);

animatedEls.forEach(el => observer.observe(el));

// Also observe skill and edu cards for bar animations
document.querySelectorAll('.skill-card, .edu-card').forEach(card => observer.observe(card));

// ── Animate skill bars on skill card hover ────────────────────
// (already handled by observer above, but ensure they animate on scroll too)
const skillBars = document.querySelectorAll('.skill-bar[data-width]');
const skillBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const fill = bar.querySelector('.skill-bar-fill');
      if (fill && fill.style.width === '0%' || fill && !fill.style.width) {
        setTimeout(() => {
          fill.style.width = bar.getAttribute('data-width') + '%';
        }, 200);
      }
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillBarObserver.observe(bar));

// ── Education Score Bar Observer ──────────────────────────────
const eduFills = document.querySelectorAll('.edu-score-fill[data-width]');
const eduBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      setTimeout(() => {
        fill.style.width = fill.getAttribute('data-width') + '%';
      }, 300);
    }
  });
}, { threshold: 0.5 });

eduFills.forEach(fill => eduBarObserver.observe(fill));

// ── Animated Counter ──────────────────────────────────────────
const statNumbers = document.querySelectorAll('.stat-number[data-target]');

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

// ── Particle Background ───────────────────────────────────────
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['#7c3aed', '#2563eb', '#06b6d4', '#a78bfa', '#60a5fa'];
  const count = 24;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      bottom: -10px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      box-shadow: 0 0 ${size * 2}px ${color};
    `;

    container.appendChild(p);
  }
})();

// ── Contact Form ──────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !subject || !message) {
      alert('Please fill in all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    const submitBtn = document.getElementById('submitContactForm');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="btn-icon">⏳</span> Sending...';
    submitBtn.disabled = true;

    fetch("https://formsubmit.co/ajax/suchismitajuli@gmail.com", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        phone: phone,
        subject: subject,
        message: message
      })
    })
      .then(response => response.json())
      .then(data => {
        formSuccess.classList.add('visible');
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        setTimeout(() => formSuccess.classList.remove('visible'), 5000);
      })
      .catch(error => {
        alert("Oops! There was a problem sending your message.");
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        console.error(error);
      });
  });
}

// ── Resume Button Fallback ────────────────────────────────────
// Link goes to resume.html; if resume.pdf is missing we still let them open the HTML resume.
const resumeBtn = document.getElementById('resumeBtn');
if (resumeBtn) {
  resumeBtn.addEventListener('click', () => {
    fetch('resume.pdf', { method: 'HEAD' })
      .then(res => {
        if (!res.ok) showToast('Resume PDF on request. You’re viewing the web version.');
      })
      .catch(() => {});
  });
}

function showToast(msg) {
  const existing = document.getElementById('toastMsg');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toastMsg';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(135deg, #7c3aed, #2563eb);
    color: #fff;
    padding: 14px 28px;
    border-radius: 999px;
    font-size: 0.9rem;
    font-weight: 500;
    z-index: 9999;
    box-shadow: 0 8px 30px rgba(124,58,237,0.4);
    max-width: 90vw;
    text-align: center;
    animation: slideUp 0.4s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ── Smooth hover parallax on profile image ────────────────────
const profileWrapper = document.querySelector('.profile-wrapper');
if (profileWrapper) {
  profileWrapper.addEventListener('mousemove', (e) => {
    const rect = profileWrapper.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const frame = profileWrapper.querySelector('.profile-frame');
    if (frame) {
      frame.style.transform = `rotate3d(${-dy}, ${dx}, 0, 10deg) translateY(-6px)`;
    }
  });

  profileWrapper.addEventListener('mouseleave', () => {
    const frame = profileWrapper.querySelector('.profile-frame');
    if (frame) {
      frame.style.transform = '';
    }
  });
}

// ── Inject toast animation ────────────────────────────────────
const toastStyle = document.createElement('style');
toastStyle.textContent = `@keyframes slideUp { from { transform: translateX(-50%) translateY(20px); opacity: 0; } to { transform: translateX(-50%) translateY(0); opacity: 1; } }`;
document.head.appendChild(toastStyle);

console.log('%c🛡️ Suchismita Swain – Trust & Safety Portfolio', 'color: #a78bfa; font-size: 14px; font-weight: bold;');

/* ── Suitable Jobs section (commented out for now) ─────────────
// ── Job Automator Logic ───────────────────────────────────────
const API_URL = 'http://localhost:5050';
let allJobs = [];
let currentFilter = 'all';

async function fetchJobs() {
  console.log('Fetching jobs from:', API_URL);
  const jobsGrid = document.getElementById('jobsGrid');
  const jobCountText = document.getElementById('jobCountText');

  try {
    const response = await fetch(`${API_URL}/jobs`);
    if (!response.ok) throw new Error('Could not fetch jobs');

    allJobs = await response.json();
    updateJobDisplay();
  } catch (error) {
    console.error('Job Service Error:', error);
    jobsGrid.innerHTML = `
      <div class="loading-jobs" id="jobsOfflineMessage">
        <p style="color: var(--clr-accent);">Job service is offline. Make sure the backend is running on port 5050.</p>
        <p style="font-size: 0.8rem; margin-top: 10px;">In the <strong>BE</strong> folder run: <code>python main.py</code></p>
        <p style="font-size: 0.7rem; color: #888; margin-top: 8px;">Error: ${error.message}</p>
        <button type="button" class="btn btn-primary" id="retryJobsBtn" style="margin-top: 16px;">
          <span class="btn-icon">🔄</span> Retry
        </button>
      </div>
    `;
    jobCountText.textContent = "Service offline";
    document.getElementById('retryJobsBtn')?.addEventListener('click', () => fetchJobs());
  }
}

// Trigger Initial Fetch
fetchJobs();

function updateJobDisplay() {
  const filteredJobs = currentFilter === 'all'
    ? allJobs
    : allJobs.filter(j => j.source.toLowerCase() === currentFilter.toLowerCase());

  renderJobs(filteredJobs);

  const jobCountText = document.getElementById('jobCountText');
  if (filteredJobs.length > 0) {
    jobCountText.textContent = `Displaying ${filteredJobs.length} matches from ${currentFilter === 'all' ? 'all sources' : currentFilter}.`;
  } else {
    jobCountText.textContent = `No jobs found for ${currentFilter}.`;
  }
}

function renderJobs(jobs) {
  const jobsGrid = document.getElementById('jobsGrid');
  if (jobs.length === 0) {
    jobsGrid.innerHTML = '<div class="loading-jobs"><p>No jobs found.</p></div>';
    return;
  }

  jobsGrid.innerHTML = jobs.map(job => `
    <div class="job-card fade-up">
      <div class="job-card-header">
        <span class="job-source">${job.source}</span>
        <span class="job-suitability ${job.suitability_score > 0.8 ? 'high' : ''}">
          Match: ${(job.suitability_score * 100).toFixed(0)}%
        </span>
      </div>
      <h3 class="job-title">${job.title}</h3>
      <div class="job-company">${job.company}</div>
      <div class="job-location">📍 ${job.location}</div>
      <p class="job-desc">${job.description}</p>
      <div class="job-actions" id="actions-${job.id}">
        ${job.applied ?
      '<span class="applied-badge">✅ Applied Already</span>' :
      `<button class="btn btn-primary" onclick="applyToJob('${job.id}')">Apply Now</button>
       <button class="btn btn-secondary" onclick="dismissJob('${job.id}')">Dismiss</button>`
    }
      </div>
    </div>
  `).join('');

  // Observe the newly created job cards so they fade in
  jobsGrid.querySelectorAll('.job-card.fade-up').forEach(card => observer.observe(card));
}

async function applyToJob(jobId) {
  const actionsDiv = document.getElementById(`actions-${jobId}`);
  const originalHtml = actionsDiv.innerHTML;
  actionsDiv.innerHTML = '<span class="status-dot" style="margin-right: 5px;"></span> Applying...';

  try {
    const response = await fetch(`${API_URL}/apply/${jobId}`, { method: 'POST' });
    if (response.ok) {
      actionsDiv.innerHTML = '<span class="applied-badge">✅ Applied Successfully</span>';
      showToast('Application sent!');
      // Update local state
      const job = allJobs.find(j => j.id === jobId);
      if (job) job.applied = true;
    } else {
      throw new Error('Application failed');
    }
  } catch (error) {
    actionsDiv.innerHTML = originalHtml;
    showToast('Failed to apply. Check backend.');
  }
}

async function dismissJob(jobId) {
  const card = document.querySelector(`[onclick*="${jobId}"]`).closest('.job-card');
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  setTimeout(() => card.remove(), 300);
}

// Tab Filtering
document.querySelectorAll('.dash-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.getAttribute('data-filter');
    updateJobDisplay();
  });
});

document.getElementById('applyAllBtn').addEventListener('click', async () => {
  const btn = document.getElementById('applyAllBtn');
  const originalText = btn.innerHTML;
  btn.innerHTML = 'Applying...';
  btn.disabled = true;

  try {
    const response = await fetch(`${API_URL}/apply-all`, { method: 'POST' });
    if (response.ok) {
      showToast('Applied to all matches!');
      fetchJobs();
    }
  } catch (error) {
    showToast('Error applying to all.');
  } finally {
    btn.innerHTML = originalText;
    btn.disabled = false;
  }
});

const jobsNav = document.getElementById('nav-jobs');
if (jobsNav) {
  jobsNav.addEventListener('click', () => fetchJobs());
}

const jobsSection = document.getElementById('jobs');
if (jobsSection) {
  const jobsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      fetchJobs();
      jobsObserver.unobserve(jobsSection);
    }
  }, { threshold: 0.05, rootMargin: '100px' });
  jobsObserver.observe(jobsSection);

  // Fallback: If not loaded after 3 seconds, try again
  setTimeout(() => {
    if (allJobs.length === 0) fetchJobs();
  }, 3000);
}
──────────────────────────────────────────────────────────────── */
