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
      (/^preset-\d{1,2}$/.test(profile?.avatar) ||
        ["cyrus", "messi", "germany", "gallery"].includes(profile.avatar))
    );
    document.body.classList.toggle("achaemenid-mode", validProfile && profile.avatar === "cyrus");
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

  const profileDialog = document.createElement("dialog");
  profileDialog.className = "profile-dialog";
  profileDialog.setAttribute("aria-labelledby", "profileDialogTitle");
  profileDialog.innerHTML = `
    <form class="profile-edit-form" id="profileEditForm">
      <header class="profile-edit-heading">
        <h2 id="profileDialogTitle">ویرایش مشخصات حساب</h2>
        <button id="closeProfileDialog" type="button" aria-label="بستن پنجره">×</button>
      </header>
      <label class="profile-edit-field" for="editProfileName">
        نام نمایشی
        <input id="editProfileName" name="name" type="text" maxlength="32" autocomplete="nickname" required>
      </label>
      <label class="profile-edit-field" for="editProfileEmail">
        ایمیل
        <input id="editProfileEmail" name="email" type="email" autocomplete="email" required>
      </label>
      <fieldset class="profile-edit-avatar-field">
        <legend>انتخاب آواتار</legend>
        <div class="profile-edit-avatar-grid" id="profileEditAvatarGrid" role="group" aria-label="انتخاب آواتار">
          <div class="profile-edit-rank">
            <span class="profile-edit-rank-label">آواتار اصلی</span>
            <div class="profile-edit-primary" id="profileEditPrimary"></div>
          </div>
          <div class="profile-edit-rank">
            <span class="profile-edit-rank-label">آواتارهای ویژه</span>
            <div class="profile-edit-featured" id="profileEditFeatured"></div>
          </div>
          <div class="profile-edit-rank">
            <span class="profile-edit-rank-label">آواتارهای فرعی</span>
            <div class="profile-edit-secondary" id="profileEditSecondary"></div>
          </div>
        </div>
        <div class="profile-dialog-gallery-row">
          <button class="profile-dialog-gallery" id="profileDialogGallery" type="button" aria-pressed="false">انتخاب عکس از گالری</button>
          <span class="profile-dialog-hint">حداکثر ۱۰۰ مگابایت؛ روی همین دستگاه ذخیره می‌شود.</span>
          <input id="profileDialogFile" type="file" accept="image/*" hidden>
        </div>
      </fieldset>
      <p class="profile-dialog-message" id="profileDialogMessage" role="status" aria-live="polite"></p>
      <div class="profile-dialog-actions">
        <button class="profile-dialog-cancel" id="cancelProfileEdit" type="button">انصراف</button>
        <button class="profile-dialog-save" id="saveProfileEdit" type="submit">ذخیرهٔ تغییرات</button>
      </div>
    </form>`;
  document.body.append(profileDialog);

  const profileEditForm = document.getElementById("profileEditForm");
  const editNameInput = document.getElementById("editProfileName");
  const editEmailInput = document.getElementById("editProfileEmail");
  const editAvatarGrid = document.getElementById("profileEditAvatarGrid");
  const editPrimaryGrid = document.getElementById("profileEditPrimary");
  const editFeaturedGrid = document.getElementById("profileEditFeatured");
  const editSecondaryGrid = document.getElementById("profileEditSecondary");
  const editGalleryButton = document.getElementById("profileDialogGallery");
  const editFileInput = document.getElementById("profileDialogFile");
  const editMessage = document.getElementById("profileDialogMessage");
  const editSaveButton = document.getElementById("saveProfileEdit");
  const maxAvatarBytes = 100 * 1024 * 1024;
  const avatarChoices = window.FortniteAvatars.choices;
  const avatarNames = {
    cyrus: "کوروش کبیر",
    messi: "لیونل مسی",
    germany: "آواتار گیمینگ آلمان"
  };
  let editSelectedAvatar = null;
  let editAvatarFile = null;
  let editPreviewUrl = null;

  function getAvatarName(avatarId) {
    if (avatarNames[avatarId]) return avatarNames[avatarId];
    const match = /^preset-(\d{1,2})$/.exec(avatarId || "");
    return match ? `آواتار فرعی ${match[1]}` : "آواتار";
  }

  function updateEditAvatarSelection() {
    editAvatarGrid.querySelectorAll(".profile-edit-avatar-option").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.avatar === editSelectedAvatar));
    });
    editGalleryButton.setAttribute("aria-pressed", String(editSelectedAvatar === "gallery"));
  }

  function resetEditGalleryButton() {
    if (editPreviewUrl) {
      URL.revokeObjectURL(editPreviewUrl);
      editPreviewUrl = null;
    }
    editAvatarFile = null;
    editGalleryButton.replaceChildren(document.createTextNode("انتخاب عکس از گالری"));
  }

  function renderEditAvatarChoices(currentAvatar) {
    editPrimaryGrid.replaceChildren();
    editFeaturedGrid.replaceChildren();
    editSecondaryGrid.replaceChildren();
    const choices = [...avatarChoices];
    if (/^preset-(1[89]|20)$/.test(currentAvatar || "")) choices.push(currentAvatar);
    choices.forEach(avatarId => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "profile-edit-avatar-option";
      button.dataset.avatar = avatarId;
      button.setAttribute("aria-label", getAvatarName(avatarId));
      button.title = getAvatarName(avatarId);
      const art = document.createElement("span");
      art.className = "avatar-art";
      art.innerHTML = window.FortniteAvatars.getSvg(avatarId);
      const label = document.createElement("span");
      label.className = "avatar-label";
      label.textContent = getAvatarName(avatarId);
      button.append(art, label);
      button.addEventListener("click", () => {
        editSelectedAvatar = avatarId;
        resetEditGalleryButton();
        editMessage.textContent = avatarId === "cyrus"
          ? `منم کوروش، شاه جهان، شاه شاه‌ها.${window.FortniteAvatars.speakCyrusLine() ? "" : " صدای فارسی در این مرورگر در دسترس نیست."}`
          : `آواتار ${getAvatarName(avatarId)} انتخاب شد.`;
        updateEditAvatarSelection();
      });
      const target = avatarId === "cyrus"
        ? editPrimaryGrid
        : ["messi", "germany"].includes(avatarId)
          ? editFeaturedGrid
          : editSecondaryGrid;
      target.append(button);
    });
    updateEditAvatarSelection();
  }

  async function openProfileEditor() {
    let profile;
    try {
      profile = JSON.parse(localStorage.getItem("fortniteHubProfile"));
    } catch (error) {
      console.error("Could not read the profile for editing:", error);
      editMessage.textContent = "خواندن مشخصات حساب ممکن نشد.";
      profileDialog.showModal();
      return;
    }
    if (!profile?.email || !profile?.name || !profile?.avatar) {
      editMessage.textContent = "مشخصات حساب پیدا نشد؛ دوباره وارد شو.";
      profileDialog.showModal();
      return;
    }

    editNameInput.value = profile.name;
    editEmailInput.value = profile.email;
    editSelectedAvatar = profile.avatar;
    editMessage.textContent = "";
    resetEditGalleryButton();
    renderEditAvatarChoices(profile.avatar);

    if (profile.avatar === "gallery") {
      try {
        const imageBlob = await window.FortniteProfileStore.loadAvatar();
        if (imageBlob instanceof Blob && imageBlob.type.startsWith("image/") && imageBlob.size <= maxAvatarBytes) {
          editPreviewUrl = URL.createObjectURL(imageBlob);
          const image = document.createElement("img");
          image.src = editPreviewUrl;
          image.alt = "آواتار فعلی";
          editGalleryButton.replaceChildren(image, document.createTextNode("آواتار فعلی از گالری"));
        } else {
          editMessage.textContent = "عکس آواتار فعلی در دسترس نیست؛ دوباره انتخابش کن.";
        }
      } catch (error) {
        console.error("Could not load the current gallery avatar:", error);
        editMessage.textContent = "بارگذاری عکس آواتار فعلی ممکن نشد.";
      }
    }
    updateEditAvatarSelection();
    profileDialog.showModal();
    editNameInput.focus();
  }

  document.getElementById("profileName").addEventListener("click", openProfileEditor);
  document.getElementById("closeProfileDialog").addEventListener("click", () => profileDialog.close());
  document.getElementById("cancelProfileEdit").addEventListener("click", () => profileDialog.close());
  profileDialog.addEventListener("click", event => {
    if (event.target === profileDialog) profileDialog.close();
  });
  profileDialog.addEventListener("close", resetEditGalleryButton);
  editGalleryButton.addEventListener("click", () => editFileInput.click());
  editFileInput.addEventListener("change", () => {
    const file = editFileInput.files?.[0];
    editFileInput.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      editMessage.textContent = "یک فایل تصویری معتبر انتخاب کن.";
      return;
    }
    if (file.size > maxAvatarBytes) {
      editMessage.textContent = "حجم عکس باید حداکثر ۱۰۰ مگابایت باشد.";
      return;
    }
    resetEditGalleryButton();
    editAvatarFile = file;
    editPreviewUrl = URL.createObjectURL(file);
    editSelectedAvatar = "gallery";
    const image = document.createElement("img");
    image.src = editPreviewUrl;
    image.alt = "پیش‌نمایش آواتار";
    editGalleryButton.replaceChildren(image, document.createTextNode("عکس جدید انتخاب شد"));
    editMessage.textContent = "";
    updateEditAvatarSelection();
  });
  profileEditForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!editSelectedAvatar) {
      editMessage.textContent = "یک آواتار انتخاب کن.";
      return;
    }

    let rawProfile;
    let originalProfile;
    try {
      rawProfile = localStorage.getItem("fortniteHubProfile");
      originalProfile = JSON.parse(rawProfile);
    } catch (error) {
      console.error("Could not parse the profile before saving:", error);
      editMessage.textContent = "ذخیرهٔ تغییرات ممکن نشد؛ دوباره وارد شو.";
      return;
    }
    if (!originalProfile?.email || !originalProfile?.name) {
      editMessage.textContent = "مشخصات حساب پیدا نشد؛ دوباره وارد شو.";
      return;
    }

    const updatedProfile = {
      ...originalProfile,
      email: editEmailInput.value.trim().toLowerCase(),
      name: editNameInput.value.trim(),
      avatar: editSelectedAvatar
    };
    const saveButton = editSaveButton;
    saveButton.disabled = true;
    editMessage.textContent = "";
    let previousGalleryAvatar;
    let avatarStorageChanged = false;
    try {
      if (originalProfile.avatar === "gallery") {
        previousGalleryAvatar = await window.FortniteProfileStore.loadAvatar();
      }
      if (updatedProfile.avatar === "gallery" && editAvatarFile) {
        await window.FortniteProfileStore.saveAvatar(editAvatarFile);
        avatarStorageChanged = true;
      } else if (updatedProfile.avatar !== "gallery" && originalProfile.avatar === "gallery") {
        await window.FortniteProfileStore.clearAvatar();
        avatarStorageChanged = true;
      }
      localStorage.setItem("fortniteHubProfile", JSON.stringify(updatedProfile));
    } catch (error) {
      console.error("Could not save edited profile:", error);
      if (avatarStorageChanged) {
        try {
          if (previousGalleryAvatar instanceof Blob) {
            await window.FortniteProfileStore.saveAvatar(previousGalleryAvatar);
          } else {
            await window.FortniteProfileStore.clearAvatar();
          }
        } catch (rollbackError) {
          console.error("Could not restore the previous gallery avatar:", rollbackError);
        }
      }
      editMessage.textContent = "ذخیرهٔ تغییرات انجام نشد؛ فضای ذخیره‌سازی دستگاه را بررسی کن.";
      return;
    } finally {
      saveButton.disabled = false;
    }

    await renderProfile();
    profileDialog.close();
  });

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
    if (editPreviewUrl) URL.revokeObjectURL(editPreviewUrl);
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
