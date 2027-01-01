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

  function getSvg(avatarId) {
    if (avatarId === "cyrus") {
      return `<svg viewBox="0 0 96 96" role="img" aria-label="Cyrus the Great">
        <defs><linearGradient id="cyrus-background" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#35d8c0"/><stop offset="1" stop-color="#164b82"/></linearGradient></defs>
        <circle cx="48" cy="48" r="46" fill="url(#cyrus-background)"/>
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
          <path d="M0 26h96v16H0zm0 28h96v16H0z" fill="#f7fbff"/>
          <path d="M15 96c2-20 13-29 33-29s31 9 33 29" fill="#f7fbff" stroke="#1b4e91" stroke-width="3"/>
          <path d="M33 67h30l9 29H24z" fill="#76cef2" stroke="#1b4e91" stroke-width="2"/>
          <path d="M44 74h8v13h-8z" fill="#fff"/>
          <circle cx="48" cy="27" r="15" fill="#f2c99f" stroke="#173050" stroke-width="2"/>
          <path d="M32 27c0-13 8-20 17-20 10 0 17 7 17 20l-5-8-7-5-8 7-9-3z" fill="#573c32"/>
          <path d="M39 28h6v2h-6zm12 0h6v2h-6z" fill="#17283c"/>
          <path d="M42 38q6 4 12 0" fill="none" stroke="#8e4d3e" stroke-width="2" stroke-linecap="round"/>
          <circle cx="76" cy="75" r="10" fill="#fff" stroke="#1b4e91" stroke-width="2"/>
          <path d="m76 68 3 4-2 5h-5l-2-5 3-4zm0 9 4 3m-6-3-4 3m6-11v-4" fill="none" stroke="#1b4e91" stroke-width="1.5"/>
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

  window.FortniteAvatars = Object.freeze({ count: 17, choices: Object.freeze(choices), getSvg });
})();
