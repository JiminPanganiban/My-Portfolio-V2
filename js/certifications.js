/* ==========================================================================
   certifications.js — Certifications page
   To add a certificate, add an entry to the CERTIFICATES list below.
   - With `link`: clicking the image opens the online credential in a new tab.
   - Without `link`: clicking the image opens it in the popup viewer.
   ========================================================================== */

const CERTIFICATES = [
  {
    title: "Google IT Support",
    org: "Coursera - Google",
    year: "2026",
    img: "assets/certificates/google-it-support.png",
    link: "https://coursera.org/share/4ddc8cf09ac2278a789e564747760626",
  },
  {
    title: "Google AI Professional",
    org: "Coursera - Google",
    year: "2026",
    img: "assets/certificates/google-ai.png",
    link: "https://coursera.org/share/1b1b41e30d7487fb6f0956a4fc84ef58",
  },
  {
    title: "Web Development Using PHP and MySQL",
    org: "Department of Information and Communications Technology",
    year: "2026",
    img: "assets/certificates/web-development-using-php-and-mysql.png",
  },
  {
    title: "Software Development & Design Thinking",
    org: "Department of Information and Communications Technology",
    year: "2025",
    img: "assets/certificates/software-development-and-design-thinking.png",
  },
  {
    title: "CSS Essentials",
    org: "Cisco Networking Academy",
    year: "2025",
    img: "assets/certificates/css-essentials.png",
  },
  {
    title: "HTML Essentials",
    org: "Cisco Networking Academy",
    year: "2025",
    img: "assets/certificates/html-essentials.png",
  },
];

/* Builds one certificate card */
function createCertCard(cert) {
  const col = document.createElement("div");
  col.className = "col-md-6";

  // Online credential → new tab. Otherwise → popup viewer.
  const linkAttrs = cert.link
    ? `href="${cert.link}" target="_blank" rel="noopener noreferrer"`
    : `href="${cert.img}" data-lightbox="certs"`;

  const badge = cert.link
    ? `<i class="bi bi-box-arrow-up-right" aria-hidden="true"></i> View credential`
    : `<i class="bi bi-zoom-in" aria-hidden="true"></i> Preview`;

  col.innerHTML = `
    <article class="cert-card reveal">
      <a class="cert-img-link" ${linkAttrs}>
        <img src="${cert.img}" class="cert-img" alt="${cert.title} certificate" loading="lazy">
        <span class="cert-badge">${badge}</span>
      </a>
      <h2 class="cert-title">${cert.title}</h2>
      <div class="cert-meta">${cert.org}</div>
      <div class="cert-meta">${cert.year}</div>
    </article>
  `;
  return col;
}

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("certContainer");
  CERTIFICATES.forEach((cert) => container.appendChild(createCertCard(cert)));

  Portfolio.observeReveal(container); // animate the new cards on scroll
});
