(() => {
  const colors = [
    ["#09c6f9","#2457ff"],["#ff4d6d","#8b1e69"],["#7ce38b","#168f83"],["#ffb84d","#ed5d28"],
    ["#bc7bff","#652ee6"],["#f2e85c","#e78a20"],["#58e1d5","#2777bb"],["#ff7ac8","#872fa8"],
    ["#c4f06a","#399548"],["#ff746d","#b62844"],["#7cbbff","#3950b9"],["#ffd36e","#a75c2f"],
    ["#66f0a3","#127e6a"],["#d69cff","#6132b5"],["#ff9b55","#b93826"],["#6de3ff","#225aa8"],
    ["#f5a6bf","#a43276"],["#b6f26e","#48802b"],["#8b9cff","#3438a5"],["#f8c56d","#975321"]
  ];
  const choices = [
    "cyrus",
    "messi",
    "germany",
    ...Array.from({ length: 17 }, (_, index) => `preset-${index + 1}`)
  ];
  const cyrusLine = "منم کوروش، شاه جهان، شاه شاه‌ها.";

  function speakCyrusLine() {
    const speech = window.speechSynthesis;
    if (!speech || typeof window.SpeechSynthesisUtterance !== "function") return false;
    const persianVoice = speech.getVoices().find(voice => /^fa(?:-|$)/i.test(voice.lang));
    if (!persianVoice) return false;

    speech.cancel();
    const utterance = new window.SpeechSynthesisUtterance(cyrusLine);
    utterance.lang = persianVoice.lang;
    utterance.voice = persianVoice;
    utterance.rate = 0.88;
    utterance.pitch = 0.95;
    speech.speak(utterance);
    return true;
  }

  function getSvg(avatarId) {
    if (avatarId === "cyrus") {
      return `<svg viewBox="0 0 96 96" role="img" aria-label="Cyrus the Great">
        <defs>
          <linearGradient id="cyrus-background" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#54d6c3"/><stop offset="1" stop-color="#164b82"/></linearGradient>
          <linearGradient id="cyrus-stone" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f2d89a"/><stop offset="1" stop-color="#bb8750"/></linearGradient>
        </defs>
        <circle cx="48" cy="48" r="46" fill="url(#cyrus-background)"/>
        <path d="M14 91V50c0-22 15-37 34-37s34 15 34 37v41z" fill="#163751" stroke="#efd28c" stroke-width="2"/>
        <path d="M22 90V52c0-17 11-29 26-29s26 12 26 29v38" fill="none" stroke="url(#cyrus-stone)" stroke-width="4"/>
        <path d="M19 54h8v29h-8zm50 0h8v29h-8zM15 82h16v5H15zm50 0h16v5H65z" fill="url(#cyrus-stone)"/>
        <path d="M31 29h10m14 0h10M31 35h8m18 0h8" stroke="#fff0bd" stroke-width="1.4" opacity=".8"/>
        <circle cx="48" cy="27" r="6" fill="#f1ca72" stroke="#fff0bd" stroke-width="1.5"/>
        <path d="m42 27-14-4-9 5 17 2m18-3 14-4 9 5-17 2m-30-2-8 5m57-5 8 5" fill="none" stroke="#f1ca72" stroke-width="2" stroke-linecap="round"/>
        <path d="M21 87c2-15 12-22 27-22s25 7 27 22" fill="#17283c" stroke="#f1ca72" stroke-width="2"/>
        <path d="M34 57c-5-7-7-15-6-25l5-13 9 6 6-14 7 14 9-6 5 13c1 10-1 18-6 25l-5 8H39z" fill="#17283c" stroke="#f4d184" stroke-width="2"/>
        <path d="m27 30 7-14 10 8 4-15 6 15 10-8 7 14-9-4-7 6H42l-7-6z" fill="#f1ca72" stroke="#fff0bd" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="48" cy="29" r="3" fill="#fff0bd"/>
        <path d="M36 37h9v3h-9zm15 0h9v3h-9z" fill="#6ff2e3"/>
        <path d="m38 51 10 4 10-4-3 13-7 6-7-6z" fill="#d2a35a" stroke="#f1ca72" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M39 59h18M42 65h12" fill="none" stroke="#754c37" stroke-width="2"/>
        <path d="M29 73 20 82m47-9 9 9" fill="none" stroke="#f1ca72" stroke-width="2"/>
      </svg>`;
    }
    if (avatarId === "messi") {
      return `<svg viewBox="0 0 96 96" role="img" aria-label="Argentina football avatar">
        <defs><clipPath id="messi-circle"><circle cx="48" cy="48" r="46"/></clipPath></defs>
        <circle cx="48" cy="48" r="46" fill="#76cef2"/>
        <g clip-path="url(#messi-circle)">
          <path d="M0 26h96v15H0zm0 29h96v15H0z" fill="#f7fbff"/>
          <path d="M9 96c2-22 15-31 39-31s37 9 39 31" fill="#f7fbff" stroke="#1b4e91" stroke-width="2.5"/>
          <path d="M31 68h34l10 28H21z" fill="#76cef2" stroke="#1b4e91" stroke-width="2"/>
          <path d="m42 68 6 9 6-9m-6 9v19" fill="none" stroke="#f7fbff" stroke-width="3"/>
          <path d="M40 60h16v12l-8 7-8-7z" fill="#d7a47c"/>
          <path d="M31 30c-1-15 6-23 17-23s18 8 17 23l-5 20c-2 9-7 14-12 14s-10-5-12-14z" fill="#f1c39b" stroke="#513c33" stroke-width="2"/>
          <path d="M30 30c0-16 7-25 18-25 12 0 19 9 18 25l-5-8-8-4-8 5-9-2z" fill="#554139"/>
          <path d="M33 21c-3 4-4 9-3 14l4-1zm30 0c3 4 4 9 3 14l-4-1z" fill="#554139"/>
          <path d="M36 32q5-4 10 0m4 0q5-4 10 0" fill="none" stroke="#604539" stroke-width="2" stroke-linecap="round"/>
          <path d="M38 35h6m8 0h6" stroke="#21344c" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="41" cy="35" r="1" fill="#17283c"/><circle cx="55" cy="35" r="1" fill="#17283c"/>
          <path d="m47 36-2 8 4 1" fill="none" stroke="#b77c62" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M39 47q9 5 18 0l-2 9q-7 7-14 0z" fill="#8a5947"/>
          <path d="M41 48q7 3 14 0m-12 5h10" fill="none" stroke="#51382f" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="76" cy="76" r="10" fill="#fff" stroke="#1b4e91" stroke-width="2"/>
          <path d="m76 69 3 4-2 5h-5l-2-5 3-4zm0 9 4 3m-6-3-4 3m6-12v-4" fill="none" stroke="#1b4e91" stroke-width="1.5"/>
        </g>
      </svg>`;
    }
    if (avatarId === "germany") {
      return `<svg viewBox="0 0 96 96" role="img" aria-label="German-themed gaming avatar">
        <defs><clipPath id="germany-circle"><circle cx="48" cy="48" r="46"/></clipPath></defs>
        <circle cx="48" cy="48" r="46" fill="#d92538"/>
        <g clip-path="url(#germany-circle)">
          <path d="M0 0h96v32H0z" fill="#17191e"/>
          <path d="M0 32h96v32H0z" fill="#d92538"/>
          <path d="M0 64h96v32H0z" fill="#f5c546"/>
          <path d="M20 50 27 31l14-10h14l14 10 7 19-5 24-12 9H36l-12-9z" fill="#131b27" stroke="#fff1bd" stroke-width="2"/>
          <path d="m29 47 7-12 12-6 12 6 7 12-5 14-8 7H42l-8-7z" fill="#202c3b" stroke="#f5c546" stroke-width="2"/>
          <path d="M35 48h10v5H35zm16 0h10v5H51z" fill="#ff454c"/>
          <path d="M42 67h12l5 8H37z" fill="#f5c546" stroke="#fff1bd" stroke-width="1.5"/>
          <path d="M48 10v12m-5-6h10" stroke="#fff1bd" stroke-width="2"/>
        </g>
      </svg>`;
    }
    const match = /^preset-(\d{1,2})$/.exec(avatarId || "");
    const index = match ? Math.min(Math.max(Number(match[1]) - 1, 0), colors.length - 1) : 0;
    const [primary, secondary] = colors[index];
    const crest = [
      '<path d="M48 13 54 25H42z"/>',
      '<circle cx="48" cy="19" r="5"/>',
      '<path d="m48 13 2.4 4.8 5.3.8-3.8 3.7.9 5.2-4.8-2.5-4.8 2.5.9-5.2-3.8-3.7 5.3-.8z"/>',
      '<path d="M43 14h10v10H43z"/>'
    ][index % 4];
    const eyes = index % 2
      ? '<path d="m39 49 6-3 3 2-6 4zm12-1 3-2 6 3-3 3z" fill="#70f4ff"/>'
      : '<path d="M37 48h9v4h-9zm13 0h9v4h-9z" fill="#70f4ff"/>';
    const side = index % 2
      ? `<path d="m26 36-8-7 2 15" fill="${secondary}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`
      : `<path d="m70 36 8-7-2 15" fill="${secondary}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 96 96" role="img" aria-label="Gaming avatar">
      <defs><linearGradient id="avatar-${index}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${primary}"/><stop offset="1" stop-color="${secondary}"/></linearGradient></defs>
      <circle cx="48" cy="48" r="46" fill="url(#avatar-${index})"/>
      <path d="M19 48 26 29 40 20h16l14 9 7 19-5 24-12 9H36l-12-9z" fill="#121a29" stroke="#e9f4ff" stroke-width="2.5"/>
      <path d="m27 43 7-12 14-7 14 7 7 12-5 17-9 8H41l-9-8z" fill="${primary}" stroke="#fff" stroke-opacity=".72" stroke-width="2"/>
      <path d="M31 45 42 39h12l11 6-4 12-8 5h-10l-8-5z" fill="#101722"/>
      ${eyes}
      <path d="M42 66h12l5 8H37z" fill="${secondary}" stroke="#fff" stroke-opacity=".65" stroke-width="1.5"/>
      <g fill="#fff">${crest}</g>
      ${side}
    </svg>`;
  }

  window.FortniteAvatars = Object.freeze({ count: 17, choices: Object.freeze(choices), getSvg, speakCyrusLine });
})();
