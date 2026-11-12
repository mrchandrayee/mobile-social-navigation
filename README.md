# Mobile Social Navigation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/mobile-social-navigation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 21.33-second video.

## What appears in the recording

The video shows a compact mobile-style bottom navigation with three social icons:
- Facebook
- Twitter
- Instagram

The active icon lifts above the black navigation strip into a circular dark bubble. A 70px gradient indicator sits behind it and slides horizontally when a different icon is selected. The source panel shows a `.phone` container, three radio inputs (`s1`, `s2`, `s3`), labels with social SVG image URLs, a `.circle`, `.phone_content`, `.phone_bottom`, and an `.indicator`.

The CSS panels show the 320px-wide phone layout, 260px height, bottom navigation strip, hidden radio inputs, clickable labels, and CSS sibling selectors that move the active icon and indicator. This reconstruction keeps the same CSS-radio interaction but uses local inline SVG icons rather than the original remote image URLs.

## Features

- Three selectable items: Facebook, Twitter, Instagram.
- Radio-input state controls the active item.
- Active icon lifts above the black navigation strip.
- Circular black cutout and sliding gradient indicator.
- Smooth cubic-bezier transition.
- Responsive layout.
- Small live selected-item label.
- No external icon libraries or build step.

## Run

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Structure

```text
mobile-social-navigation/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Source accuracy

The HTML and CSS code visible in the recording is partially readable and has been used to guide the structure and animation. The full original source is not completely legible, so this is a complete runnable recreation, not a claim of verbatim extraction.
