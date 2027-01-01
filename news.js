(() => {
  const grid = document.getElementById("newsGrid");
  const updated = document.getElementById("newsUpdated");

  function showMessage(message, isError = false) {
    const status = document.createElement("div");
    status.className = `shop-status${isError ? " error" : ""}`;
    status.textContent = message;
    grid.replaceChildren(status);
  }

  async function loadNews() {
    try {
      const response = await fetch("https://fortnite-api.com/v2/news?language=en");
      if (!response.ok) throw new Error(`دریافت خبرها ناموفق بود (${response.status}).`);
      const json = await response.json();
      const stories = json.data?.br?.motds || json.data?.br?.messages || [];
      updated.textContent = `آخرین بررسی: ${new Date().toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" })}`;
      if (!stories.length) {
        showMessage("خبر تازه‌ای از API دریافت نشد؛ برای اطلاعیه‌های جدید صفحهٔ رسمی را ببین.");
        return;
      }

      const cards = stories.slice(0, 18).map(story => {
        const card = document.createElement("article");
        card.className = "news-card";
        const imageUrl = story.image || story.tileImage;
        if (imageUrl) {
          try {
            if (new URL(imageUrl).protocol === "https:") {
              const image = document.createElement("img");
              image.src = imageUrl;
              image.alt = "";
              image.loading = "lazy";
              image.onerror = () => { image.hidden = true; };
              card.append(image);
            }
          } catch {
            // Ignore malformed remote image URLs but keep the news text.
          }
        }
        const body = document.createElement("div");
        body.className = "news-card-body";
        const title = document.createElement("h2");
        title.textContent = story.title || story.tabTitle || "Fortnite update";
        const description = document.createElement("p");
        description.textContent = story.body || "اطلاعیهٔ تازهٔ Fortnite.";
        body.append(title, description);
        card.append(body);
        return card;
      });
      grid.replaceChildren(...cards);
      window.observeSiteReveals(grid);
    } catch (error) {
      console.error("Could not load Fortnite news:", error);
      updated.textContent = "";
      showMessage(error.message || "دریافت اخبار در حال حاضر ممکن نیست. خبرهای رسمی را بررسی کن.", true);
    }
  }

  loadNews();
})();
