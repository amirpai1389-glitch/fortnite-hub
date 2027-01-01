(() => {
  const container = document.getElementById("shopContainer");
  const dateBadge = document.getElementById("shopDate");

  function showStatus(message, isError = false) {
    const status = document.createElement("div");
    status.className = `shop-status${isError ? " error" : ""}`;
    status.textContent = message;
    container.replaceChildren(status);
  }

  async function loadShop() {
    try {
      const response = await fetch("https://fortnite-api.com/v2/shop/br/combined");
      if (!response.ok) throw new Error(`درخواست آیتم‌شاپ ناموفق بود (${response.status}).`);
      const json = await response.json();
      const entries = json.data?.entries || [];
      dateBadge.textContent = json.data?.date
        ? `به‌روزرسانی: ${new Date(json.data.date).toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" })}`
        : "آیتم‌شاپ امروز";
      if (!entries.length) {
        showStatus("امروز آیتمی برای نمایش دریافت نشد.");
        return;
      }

      const cards = [];
      for (const entry of entries.slice(0, 40)) {
        const item = entry.brItems?.[0];
        if (!item) continue;
        const card = document.createElement("article");
        card.className = "shop-card";
        const image = document.createElement("img");
        const imageUrl = item.images?.icon || item.images?.smallIcon;
        if (imageUrl) {
          try {
            if (new URL(imageUrl).protocol === "https:") image.src = imageUrl;
          } catch {
            image.removeAttribute("src");
          }
        }
        image.alt = item.name || "آیتم فورتنایت";
        image.loading = "lazy";
        image.onerror = () => { image.hidden = true; };
        const body = document.createElement("div");
        body.className = "card-body";
        const name = document.createElement("div");
        name.className = "card-name";
        name.textContent = item.name || "آیتم ناشناس";
        const type = document.createElement("div");
        type.className = "card-type";
        type.textContent = item.type?.displayValue || "Cosmetic";
        const price = document.createElement("div");
        price.className = "card-price";
        price.textContent = `${entry.finalPrice ?? entry.regularPrice ?? 0} V-Bucks`;
        const rarity = document.createElement("span");
        const rarityValue = (item.rarity?.value || "common").toLowerCase();
        rarity.className = `card-rarity ${["legendary", "epic", "rare", "uncommon"].includes(rarityValue) ? `rarity-${rarityValue}` : ""}`;
        rarity.textContent = item.rarity?.displayValue || "Common";
        body.append(name, type, price, rarity);
        card.append(image, body);
        cards.push(card);
      }
      container.replaceChildren(...cards);
      window.observeSiteReveals(container);
    } catch (error) {
      console.error("Could not load the Fortnite Item Shop:", error);
      showStatus(error.message || "دریافت آیتم‌شاپ ناموفق بود. لطفاً بعداً دوباره تلاش کن.", true);
    }
  }

  loadShop();
})();
