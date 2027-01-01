(() => {
  const accountArea = document.getElementById("accountArea");
  let galleryUrl = null;

  async function renderProfile(animate = false) {
    let profile;
    try {
      profile = JSON.parse(localStorage.getItem("fortniteHubProfile"));
    } catch (error) {
      console.error("Could not read the local profile:", error);
    }

    const validProfile = Boolean(
      profile?.email &&
      profile?.name &&
      (/^preset-\d{1,2}$/.test(profile?.avatar) || profile.avatar === "cyrus" || profile.avatar === "gallery")
    );
    accountArea.hidden = !validProfile;
    document.getElementById("loginLink").hidden = validProfile;
    if (!validProfile) return;

    document.getElementById("profileName").textContent = profile.name;
    const avatarElement = document.getElementById("profileAvatar");
    if (galleryUrl) {
      URL.revokeObjectURL(galleryUrl);
      galleryUrl = null;
    }
    avatarElement.replaceChildren();

    if (profile.avatar === "gallery") {
      try {
        const imageBlob = await window.FortniteProfileStore.loadAvatar();
        if (imageBlob instanceof Blob && imageBlob.type.startsWith("image/") && imageBlob.size <= 100 * 1024 * 1024) {
          galleryUrl = URL.createObjectURL(imageBlob);
          const image = document.createElement("img");
          image.src = galleryUrl;
          image.alt = "Profile avatar";
          avatarElement.append(image);
        }
      } catch (error) {
        console.error("Could not load the gallery avatar:", error);
      }
    }
    if (!avatarElement.hasChildNodes()) {
      avatarElement.innerHTML = window.FortniteAvatars.getSvg(profile.avatar);
    }
    if (animate) {
      accountArea.classList.remove("is-new");
      requestAnimationFrame(() => accountArea.classList.add("is-new"));
    }
  }

  let newlyCreated = false;
  try {
    newlyCreated = sessionStorage.getItem("fortniteHubProfileNew") === "1";
    sessionStorage.removeItem("fortniteHubProfileNew");
  } catch {
    newlyCreated = false;
  }
  renderProfile(newlyCreated);

  document.getElementById("signOutButton").addEventListener("click", async () => {
    localStorage.removeItem("fortniteHubProfile");
    try {
      await window.FortniteProfileStore.clearAvatar();
    } catch (error) {
      console.error("Could not remove the saved gallery avatar:", error);
    }
    if (galleryUrl) {
      URL.revokeObjectURL(galleryUrl);
      galleryUrl = null;
    }
    renderProfile();
  });
  window.addEventListener("beforeunload", () => {
    if (galleryUrl) URL.revokeObjectURL(galleryUrl);
  });

  const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" })
    : null;
  const observed = new WeakSet();
  window.observeSiteReveals = (root = document) => {
    root.querySelectorAll(".page-hero, .page-section, .feature-card, .news-card, .shop-card, .season-item, .info-card").forEach((element, index) => {
      if (observed.has(element)) return;
      observed.add(element);
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${(index % 6) * 65}ms`);
      if (revealObserver) revealObserver.observe(element);
      else element.classList.add("is-visible");
    });
  };
  window.observeSiteReveals();
})();
