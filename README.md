# Manakhati | مناخاتي

<img src="demo/manakhati-social-icon.png" width="92" alt="Manakhati icon">

A compact weather demo by Ammar Elbedweihy.

Search for a city to explore current temperature, humidity, wind and a five-day temperature forecast. The interface supports Arabic and English.

## Project walkthrough

[![Watch the full project](demo/poster.svg)](demo.html)

[Play the walkthrough](demo.html)

Place your recording at `demo/manakhati-demo.mp4` to enable the video player. The recording presents the complete project, including its climate analytics and temperature model comparisons.

## Full implementation

Contact [Ammar Elbedweihy on LinkedIn](https://www.linkedin.com/in/ammar-elbedwehy2000) to request a review of the full implementation and private source.

## Run and publish

Run `python3 -m http.server 8000` in this folder for local preview.

For GitHub Pages, upload this folder’s contents, including `.nojekyll`, into the root of the main branch. Select main and /(root) in Settings → Pages.

If an earlier edition containing advanced source has already been published, create a fresh public repository for this demo and make the previous repository private. Replacing the working files in an existing repository preserves its earlier Git history. Keep the complete project in a private repository and invite reviewers individually.

## Privacy

City queries and coordinates are sent directly to Open-Meteo. The browser saves only the selected interface language. Video playback loads the recording from this site.

## Copyright and attribution

© 2026 Ammar Elbedweihy. All rights reserved in the original code and documentation, except as otherwise stated. Contact the author for permission to reuse, modify or redistribute original project material, subject to applicable law and GitHub’s terms.

Weather data are provided by [Open-Meteo](https://open-meteo.com/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). API access is subject to the provider’s terms. IBM Plex fonts retain the SIL Open Font License included in the fonts folder. Third-party materials retain their original licenses.

Forecasts are model estimates. Consult official meteorological agencies for weather warnings.
