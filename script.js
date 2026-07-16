const courseData = {
  engineering: {
    index: "01 / 06",
    title: "Engineering & Technology",
    courses: ["Artificial Intelligence & ML", "Computer Science Engineering", "Cyber Security", "Civil Engineering", "Mechanical Engineering", "Electrical Engineering", "Robotics & Automation", "Data Science", "Electronics & Communication", "Chemical Engineering", "Petroleum Engineering", "Biotechnology", "Food Technology", "Aerospace Engineering", "Textile Technology", "Automobile Engineering", "Mechatronics", "Information Technology", "Biomedical Engineering", "Architecture"]
  },
  medical: {
    index: "02 / 06",
    title: "Medical & Clinical Sciences",
    courses: ["MBBS", "BDS", "BAMS", "BHMS", "BUMS", "Veterinary Science", "B.Sc Nursing", "Pharm.D", "B.Pharm", "Physiotherapy", "Occupational Therapy", "Public Health", "Clinical Psychology", "Audiology & Speech", "Emergency Medicine", "Respiratory Therapy"]
  },
  allied: {
    index: "03 / 06",
    title: "Allied Health Sciences",
    courses: ["Medical Laboratory Technology", "Medical Radiology", "Optometry", "Dialysis Technology", "Critical Care Technology", "Operation Theatre Technology", "Cardiac Care Technology", "Perfusion Technology", "Anaesthesia Technology", "Neuro Science Technology", "Physician Assistant", "Renal Dialysis", "Nutrition & Dietetics", "Forensic Science", "Health Information Management", "Hospital Administration"]
  },
  arts: {
    index: "04 / 06",
    title: "Arts, Science & Creative Studies",
    courses: ["BCA", "BA English", "B.Sc Artificial Intelligence", "B.Sc Data Science", "Cyber Forensics", "Digital Marketing", "Psychology", "Journalism & Mass Communication", "Interior Design", "Animation & VFX", "Criminology", "Visual Communication", "Fashion Design", "Hotel Management", "Economics", "Mathematics", "Biotechnology", "Microbiology", "Computer Science", "Social Work"]
  },
  management: {
    index: "05 / 06",
    title: "Business & Management",
    courses: ["BBA", "B.Com Finance", "B.Com Computer Applications", "B.Com International Finance", "Aviation Management", "Logistics & Supply Chain", "Hospital Administration", "Hotel Management", "Travel & Tourism", "Digital Business", "Business Analytics", "Entrepreneurship", "Banking & Insurance", "Professional Accounting", "Retail Management", "Human Resource Management"]
  },
  postgraduate: {
    index: "06 / 06",
    title: "Postgraduate Programs",
    courses: ["MBA", "MCA", "M.Tech", "M.Sc Data Science", "M.Sc Artificial Intelligence", "M.Sc Psychology", "M.Sc Nursing", "Master of Public Health", "M.Com", "MA English", "MA Economics", "MSW", "M.Pharm", "MPT", "M.Sc Biotechnology", "PG Diploma Programs"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("page-loader");
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");
  const glow = document.querySelector(".mouse-glow");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.body.classList.add("no-scroll");
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      loader.classList.add("hidden");
      document.body.classList.remove("no-scroll");
    }, 450);
  });
  window.setTimeout(() => {
    loader.classList.add("hidden");
    document.body.classList.remove("no-scroll");
  }, 2400);

  const handleScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 35);
    backToTop.classList.toggle("show", window.scrollY > 650);
  };
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", event => {
      glow.style.opacity = "1";
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    });
    document.addEventListener("mouseleave", () => { glow.style.opacity = "0"; });
  }

  const words = ["career planning", "college selection", "scholarship support", "admission success"];
  const typingElement = document.getElementById("typing-text");
  let wordIndex = 0;
  let characterIndex = words[0].length;
  let deleting = true;
  const type = () => {
    const word = words[wordIndex];
    characterIndex += deleting ? -1 : 1;
    typingElement.textContent = word.slice(0, characterIndex);
    let delay = deleting ? 45 : 78;
    if (!deleting && characterIndex === word.length) { deleting = true; delay = 1600; }
    if (deleting && characterIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; delay = 350; }
    window.setTimeout(type, delay);
  };
  if (!prefersReducedMotion) window.setTimeout(type, 1700);

  const listElement = document.getElementById("course-list");
  const renderCourses = key => {
    const selected = courseData[key];
    document.getElementById("course-index").textContent = selected.index;
    document.getElementById("course-title").textContent = selected.title;
    listElement.innerHTML = selected.courses.map((course, index) => `<div class="course-item" style="animation-delay:${index * 18}ms"><i class="fa-solid fa-circle"></i><span>${course}</span></div>`).join("");
  };
  renderCourses("engineering");
  document.querySelectorAll(".course-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".course-tab").forEach(item => item.classList.remove("active"));
      tab.classList.add("active");
      renderCourses(tab.dataset.course);
    });
  });

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const duration = 1400;
      const start = performance.now();
      const update = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(target * eased).toLocaleString("en-IN");
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
      counterObserver.unobserve(counter);
    });
  }, { threshold: .6 });
  document.querySelectorAll(".counter").forEach(counter => counterObserver.observe(counter));

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-40% 0px -52%", threshold: 0 });
  sections.forEach(section => sectionObserver.observe(section));

  document.querySelectorAll("#mainNav a").forEach(link => {
    link.addEventListener("click", () => {
      const collapseElement = document.getElementById("mainNav");
      if (collapseElement.classList.contains("show") && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(collapseElement).hide();
    });
  });

  if (window.AOS) AOS.init({ duration: 760, once: true, offset: 60, easing: "ease-out-cubic", disable: prefersReducedMotion });

  if (window.Swiper) {
    new Swiper(".testimonial-swiper", {
      loop: true,
      speed: 750,
      spaceBetween: 22,
      slidesPerView: 1,
      centeredSlides: true,
      autoplay: prefersReducedMotion ? false : { delay: 5200, disableOnInteraction: false },
      navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
      pagination: { el: ".swiper-pagination", clickable: true },
      breakpoints: { 768: { slidesPerView: 1.35 }, 1100: { slidesPerView: 1.75, spaceBetween: 28 } }
    });
  }

  if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".timeline-progress span", {
      height: "100%", ease: "none",
      scrollTrigger: { trigger: ".timeline", start: "top 65%", end: "bottom 65%", scrub: true }
    });
    document.querySelectorAll("[data-parallax]").forEach(element => {
      const amount = Number(element.dataset.parallax) * 500;
      gsap.to(element, { y: amount, ease: "none", scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }

  const form = document.getElementById("application-form");
  document.getElementById("form-next").value = `${window.location.origin}${window.location.pathname}?submitted=true#apply`;
  form.addEventListener("submit", () => {
    const submitButton = form.querySelector("button[type='submit']");
    submitButton.innerHTML = "Sending Enquiry <i class='fa-solid fa-circle-notch fa-spin'></i>";
    submitButton.disabled = true;
  });

  if (new URLSearchParams(window.location.search).get("submitted") === "true") {
    const notice = document.createElement("div");
    notice.className = "submission-notice";
    notice.innerHTML = `<i class="fa-solid fa-circle-check"></i><div><strong>Enquiry received.</strong><span>Our admission advisor contacts you shortly.</span></div><button aria-label="Close notification"><i class="fa-solid fa-xmark"></i></button>`;
    document.body.appendChild(notice);
    requestAnimationFrame(() => notice.classList.add("show"));
    notice.querySelector("button").addEventListener("click", () => notice.remove());
    window.setTimeout(() => notice.remove(), 7000);
    history.replaceState({}, document.title, `${window.location.pathname}#apply`);
  }

  document.getElementById("year").textContent = new Date().getFullYear();
});
