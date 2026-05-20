document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll("a[href]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || link.target === "_blank") {
        return;
      }

      const isInternal = !href.startsWith("http://") && !href.startsWith("https://") && !href.startsWith("mailto:");
      if (!isInternal) {
        return;
      }

      event.preventDefault();
      document.body.classList.add("page-leave");
      setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thank you. Your message has been sent.");
      contactForm.reset();
    });
  }

  const productSearch = document.getElementById("productSearch");
  const sleeveFilter = document.getElementById("sleeveFilter");
  const products = Array.from(document.querySelectorAll(".product-card"));
  const noResults = document.getElementById("noResults");

  const filterProducts = () => {
    if (!products.length) {
      return;
    }

    const query = (productSearch?.value || "").trim().toLowerCase();
    const category = (sleeveFilter?.value || "all").trim().toLowerCase();
    let visibleCount = 0;

    products.forEach((product) => {
      const name = (product.dataset.name || "").toLowerCase();
      const rawCategory = (product.dataset.category || "").trim().toLowerCase();
      const itemCategory = rawCategory
        ? rawCategory.split(/[,\s]+/).filter(Boolean)
        : [];
      const matchesQuery = name.includes(query);
      const matchesCategory = category === "all" || itemCategory.includes(category);
      const isVisible = matchesQuery && matchesCategory;

      product.classList.toggle("hidden", !isVisible);
      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (noResults) {
      noResults.hidden = visibleCount > 0;
    }

    if (window.AOS) {
      setTimeout(() => {
        window.AOS.refreshHard();
      }, 0);
    }
  };

  if (productSearch || sleeveFilter) {
    productSearch?.addEventListener("input", filterProducts);
    sleeveFilter?.addEventListener("change", filterProducts);
    sleeveFilter?.addEventListener("input", filterProducts);
    window.addEventListener("pageshow", filterProducts);
    filterProducts();
  }

  const carousels = Array.from(document.querySelectorAll("[data-carousel]"));
  carousels.forEach((carousel) => {
    const image = carousel.querySelector(".carousel-image");
    const prevBtn = carousel.querySelector(".carousel-btn.prev");
    const nextBtn = carousel.querySelector(".carousel-btn.next");
    const imagesRaw = carousel.getAttribute("data-images") || "";
    const images = imagesRaw.split(",").map((x) => x.trim()).filter(Boolean);
    if (!image || images.length < 2) {
      return;
    }

    let index = 0;
    const render = () => {
      image.src = images[index];
    };

    prevBtn?.addEventListener("click", () => {
      index = (index - 1 + images.length) % images.length;
      render();
    });

    nextBtn?.addEventListener("click", () => {
      index = (index + 1) % images.length;
      render();
    });
  });

  if (window.AOS) {
    window.AOS.init({
      duration: 650,
      once: true,
      easing: "ease-out-cubic"
    });
  }
});
