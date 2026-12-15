document.addEventListener("DOMContentLoaded", () => {
  const FO_WHATSAPP_NUMBER = "919037282156";

  // Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile Menu Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Dining & Events Tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabPanels.forEach((panel) => panel.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const activePanel = document.getElementById(`tab-${target}`);
      if (activePanel) activePanel.classList.add("active");
    });
  });

  // Gallery Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      galleryItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hidden", !match);
      });
    });
  });

  // Gallery Lightbox with Next/Prev & Keyboard Support
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let currentIndex = 0;

  const getVisibleItems = () => galleryItems.filter((item) => !item.classList.contains("hidden"));

  const showLightboxAt = (index) => {
    const visible = getVisibleItems();
    if (!visible.length || !lightbox) return;
    currentIndex = (index + visible.length) % visible.length;
    const item = visible[currentIndex];
    const img = item.querySelector("img");
    const cap = item.querySelector("figcaption");
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = cap ? cap.textContent : "";
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const visible = getVisibleItems();
      const idx = visible.indexOf(item);
      if (idx === -1 || !lightbox) return;
      showLightboxAt(idx);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", (e) => {
      e.stopPropagation();
      showLightboxAt(currentIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", (e) => {
      e.stopPropagation();
      showLightboxAt(currentIndex + 1);
    });
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightboxAt(currentIndex - 1);
    if (e.key === "ArrowRight") showLightboxAt(currentIndex + 1);
  });

  // Booking / Room Enquiry Modal
  const bookingModal = document.getElementById("bookingModal");
  const roomTypeSelect = document.getElementById("roomType");
  const checkInInput = document.getElementById("checkIn");
  const checkOutInput = document.getElementById("checkOut");
  const bookingForm = document.getElementById("bookingForm");
  const bookingResult = document.getElementById("bookingResult");
  const summaryText = document.getElementById("summaryText");
  const copySummaryBtn = document.getElementById("copySummaryBtn");
  const whatsappLink = document.getElementById("whatsappLink");

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const formatISO = (d) => d.toISOString().split("T")[0];

  if (checkInInput && checkOutInput) {
    checkInInput.value = formatISO(today);
    checkInInput.min = formatISO(today);
    checkOutInput.value = formatISO(tomorrow);
    checkOutInput.min = formatISO(tomorrow);

    checkInInput.addEventListener("change", () => {
      if (checkOutInput.value <= checkInInput.value) {
        const nextDay = new Date(checkInInput.value);
        nextDay.setDate(nextDay.getDate() + 1);
        checkOutInput.value = formatISO(nextDay);
      }
      checkOutInput.min = checkInInput.value;
    });
  }

  document.querySelectorAll("[data-open-booking]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const chosenRoom = trigger.dataset.openBooking;
      if (roomTypeSelect && chosenRoom) {
        for (const opt of roomTypeSelect.options) {
          if (opt.value.toLowerCase().includes(chosenRoom.toLowerCase())) {
            roomTypeSelect.value = opt.value;
            break;
          }
        }
      }
      bookingResult.hidden = true;
      bookingModal.classList.add("open");
      bookingModal.setAttribute("aria-hidden", "false");
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((closer) => {
    closer.addEventListener("click", () => {
      bookingModal.classList.remove("open");
      bookingModal.setAttribute("aria-hidden", "true");
    });
  });

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("guestName").value.trim();
      const checkIn = checkInInput.value;
      const checkOut = checkOutInput.value;
      const room = roomTypeSelect.value;
      const guests = document.getElementById("guestsCount").value;
      const notes = document.getElementById("guestNotes").value.trim();

      const message = [
        "Room Enquiry — Hotel Peninsula Thrissur",
        `Guest Name: ${name}`,
        `Room Type: ${room}`,
        `Check-In: ${checkIn}`,
        `Check-Out: ${checkOut}`,
        `Guests: ${guests}`,
        notes ? `Special Requests: ${notes}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      summaryText.textContent = message;
      bookingResult.hidden = false;

      if (whatsappLink) {
        whatsappLink.href = `https://wa.me/${FO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      }
    });
  }

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(summaryText.textContent);
        copySummaryBtn.textContent = "Copied!";
        setTimeout(() => {
          copySummaryBtn.textContent = "Copy Details";
        }, 2000);
      } catch {
        copySummaryBtn.textContent = "Select & Copy Above";
      }
    });
  }
});
