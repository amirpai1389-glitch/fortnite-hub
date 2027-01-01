# Fortnite Hub

A Persian-first Fortnite community hub with separate pages for the Item Shop,
season history, game news, guides, events, and community information.

## Run locally

Serve this directory with any static web server and open `index.html`. The Item
Shop and news pages load public data from `fortnite-api.com`, so those sections
need an internet connection.

## Local player profile

The login flow asks for a language first, then lets a player enter a display
name and email and choose one of 20 built-in gaming avatars or an image file up
to 100 MB. The profile is saved only in that browser; gallery images use
IndexedDB and profile details use local storage. The profile appears in the
navigation across the site's pages.

This is a local profile, not secure email authentication: no email is sent and
the profile is not shared across browsers or devices. Browser storage limits
may prevent saving very large images.
