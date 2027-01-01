(() => {
  const seasons = [
    [1,1,"First Steps","Oct 25, 2017","Dec 13, 2017","آغاز Battle Royale با نقشه‌ی اصلی و اولین فصل."],
    [1,2,"Fort Knights","Dec 14, 2017","Feb 21, 2018","معرفی Battle Pass و فصل شوالیه‌ها."],
    [1,3,"Meteor Strike","Feb 22, 2018","Apr 30, 2018","سقوط شهاب‌سنگ و آغاز داستان Visitor."],
    [1,4,"Brace for Impact","May 1, 2018","Jul 12, 2018","برخورد شهاب‌سنگ و معرفی قهرمانان."],
    [1,5,"Worlds Collide","Jul 12, 2018","Sep 27, 2018","برخورد دنیاها و ظهور Desert Biome."],
    [1,6,"Darkness Rises","Sep 27, 2018","Dec 6, 2018","ظهور Darkness و Cube."],
    [1,7,"You Better Watch Out","Dec 6, 2018","Feb 28, 2019","فصل زمستانی با Creative Mode."],
    [1,8,"X Marks the Spot","Feb 28, 2019","May 9, 2019","داستان گنج و Volcano."],
    [1,9,"The Future Is Yours","May 9, 2019","Aug 1, 2019","آینده و Slipstream."],
    [1,10,"Out of Time","Aug 1, 2019","Oct 13, 2019","پایان Chapter 1 با رویداد Blackout."],
    [2,1,"New World","Oct 15, 2019","Feb 20, 2020","شروع Chapter 2 با نقشه‌ی کاملاً جدید."],
    [2,2,"Top Secret","Feb 20, 2020","Jun 17, 2020","فصل جاسوسی با SHADOW و GHOST."],
    [2,3,"Splashdown!","Jun 17, 2020","Aug 27, 2020","فصل آبی با سیل و Aquaman."],
    [2,4,"Nexus War","Aug 27, 2020","Dec 1, 2020","همکاری Marvel و Galactus."],
    [2,5,"Zero Point","Dec 2, 2020","Mar 15, 2021","سفرهای بین‌بعدی و Mandalorian."],
    [2,6,"Primal","Mar 16, 2021","Jun 8, 2021","دنیای اولیه و حیوانات."],
    [2,7,"Invasion!","Jun 8, 2021","Sep 12, 2021","تهاجم بیگانگان و Superman."],
    [2,8,"Cubed","Sep 13, 2021","Dec 4, 2021","پایان Chapter 2 با Cube Queen."],
    [3,1,"Flipped","Dec 5, 2021","Mar 19, 2022","نقشه‌ی برعکس‌شده و Spider-Man."],
    [3,2,"Resistance","Mar 20, 2022","Jun 4, 2022","مقاومت در برابر Imagined Order."],
    [3,3,"Vibin’","Jun 5, 2022","Sep 17, 2022","فصل تابستانی و Rave Cave."],
    [3,4,"Paradise","Sep 18, 2022","Dec 3, 2022","پایان Chapter 3 با Herald و Chrome."],
    [4,1,"A New Beginning","Dec 4, 2022","Mar 10, 2023","شروع Chapter 4 با نقشه‌ی جدید و Geralt."],
    [4,2,"Mega","Mar 10, 2023","Jun 9, 2023","شهر Mega City و Attack on Titan."],
    [4,3,"Wilds","Jun 9, 2023","Aug 25, 2023","جنگل و Optimus Prime."],
    [4,4,"Last Resort","Aug 25, 2023","Nov 3, 2023","فصل دزدی و Vampire."],
    [5,1,"Underground","Dec 3, 2023","Mar 8, 2024","شروع Chapter 5 و Peter Griffin."],
    [5,2,"Myths & Mortals","Mar 8, 2024","May 24, 2024","اساطیر یونانی و خدایان."],
    [5,3,"Wrecked","May 24, 2024","Aug 16, 2024","آخرالزمان و Fallout."],
    [5,4,"Absolute Doom","Aug 16, 2024","Nov 2, 2024","Doctor Doom و Marvel."],
    [6,1,"Demon Hunters","Dec 1, 2024","Feb 21, 2025","شروع Chapter 6 با فرهنگ ژاپنی."],
    [6,2,"Lawless","Feb 21, 2025","May 2, 2025","فصل قانون‌شکنان و غرب وحشی."],
    [6,3,"Galactic","May 2, 2025","Aug 7, 2025","ماجراجویی کهکشانی."],
    [6,4,"???","Aug 7, 2025","Nov 2025","فصل پایانی Chapter 6."],
    [7,1,"Pacific Break","Dec 2025","Mar 2026","شروع Chapter 7 با تغییرات گیم‌پلی."],
    [7,2,"???","Mar 5, 2026","Jun 2026","فصل دوم Chapter 7."],
    [7,3,"???","Jun 2026","Aug 2026","فصل سوم Chapter 7."],
    [7,4,"Override","Aug 20, 2026","Nov 1, 2026","فصل Chapter 7."]
  ];
  const timeline = document.getElementById("seasonTimeline");
  for (const [chapter, season, name, start, end, description] of seasons) {
    const card = document.createElement("article");
    card.className = "season-item";
    const title = document.createElement("div");
    title.className = "season-name";
    title.textContent = `Chapter ${chapter} • Season ${season} — ${name}`;
    const date = document.createElement("div");
    date.className = "season-date";
    date.textContent = `${start} → ${end}`;
    const desc = document.createElement("div");
    desc.className = "season-desc";
    desc.textContent = description;
    card.append(title, date, desc);
    timeline.append(card);
  }
  window.observeSiteReveals(timeline);
})();
