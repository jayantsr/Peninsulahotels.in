document.addEventListener("DOMContentLoaded", () => {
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

  // Dining & Rooftop Tabs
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
  const galleryItems = document.querySelectorAll(".gallery-item");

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

  // Gallery Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const cap = item.querySelector("figcaption");
      if (!img || !lightbox) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = cap ? cap.textContent : "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    });
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
      }
    });
  }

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

  // Set default dates (today and tomorrow)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const formatISO = (d) => d.toISOString().split("T")[0];

  if (checkInInput && checkOutInput) {
    checkInInput.value = formatISO(today);
    checkInInput.min = formatISO(today);
    checkOutInput.value = formatISO(tomorrow);
    checkOutInput.min = formatISO(tomorrow);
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
        whatsappLink.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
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
