# Our Dream Colleges

A premium, responsive education consultancy website for **Our Dream Colleges — Bridging Dreams to Degrees**. The site presents admission guidance services, interactive course discovery, student support highlights, the consultancy process, testimonials, frequently asked questions, and a complete student enquiry experience.

## Technology

- Semantic HTML5 and modern CSS3
- Bootstrap 5 responsive utilities and components
- Vanilla JavaScript (ES6)
- AOS scroll reveals
- GSAP and ScrollTrigger motion
- Swiper.js testimonial carousel
- Font Awesome icons
- Google Fonts
- FormSubmit enquiry delivery
- Netlify static hosting configuration

## Project Structure

- `index.html` — complete page content, metadata, schema and form
- `style.css` — design system, layouts, animation and responsive styles
- `script.js` — interactions, course data, counters and scroll behavior
- `assets/logo/` — supplied brand logo in optimized formats
- `assets/icons/` — favicon and touch icon assets
- `robots.txt` and `sitemap.xml` — search engine discovery files
- `netlify.toml` — publish and security/cache header configuration

## Local Use

No build step is required. Serve the repository root with any static web server, then open the local URL in a browser.

For example:

```bash
npx serve .
```

## Enquiry Form

The application form submits directly through FormSubmit. On first use, FormSubmit may send an activation request to the configured recipient. Complete that one-time verification so subsequent student enquiries are delivered automatically.

## Content Updates

Course lists are maintained in the `courseData` object in `script.js`. Contact details, testimonials, FAQ content, legal copy and structured data are maintained in `index.html`.
