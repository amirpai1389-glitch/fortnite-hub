# Fortnite Hub

A Persian-first Fortnite community hub with separate pages for the Item Shop,
season history, game news, guides, events, and community information.

## Run locally

Serve this directory with any static web server and open `index.html`. The Item
Shop and news pages load public data from `fortnite-api.com`, so those sections
need an internet connection.

## Local player profile

The login flow welcomes players, then offers Persian, English, German, and
Argentine Spanish before asking for a display name and email. Players can
choose from 20 avatars: original Cyrus the Great, Argentina football, and
German-flag designs, plus 17 original gaming avatars; they can also use an
image file up to 100 MB. Clicking the profile name opens account editing. The
profile is saved only in that browser; gallery images use IndexedDB and profile
details use local storage. Selecting Cyrus shows the selection message,
switches the login page to an Achaemenid-inspired theme, and plays the Persian
line followed by the three Zoroastrian principles and a congratulatory message
through the browser's built-in speech synthesis when a Persian voice is
available. The welcome interlude then returns to sign-up, and the Achaemenid
theme remains across site pages while Cyrus is the profile avatar. Without a
Persian voice, the text remains visible and the player can return manually.
The avatar picker places Cyrus centered first, Messi and the German design
together below, and the 17 secondary avatars in a third tier.

This is a local profile, not secure email authentication: no email is sent and
the profile is not shared across browsers or devices. Browser storage limits
may prevent saving very large images.

To publish the public site, enable GitHub Pages under repository Settings >
Pages, choose “Deploy from a branch,” and select `main` with `/(root)`. The
site URL after Pages is enabled is
https://amirpai1389-glitch.github.io/fortnite-hub/.
