# Niyazalam Shaikh — Portfolio

Static personal portfolio and research articles site built with plain HTML, CSS, and JavaScript, configured for deployment on Vercel.

## Overview

- **Portfolio (`/`)**: Hero introduction, About, Selected Work (`ScanMyBill` & `DeskMate`), Toolkit, Journey, Contact (with email copy and phone), and an inline résumé PDF modal.
- **Articles (`/articles/`)**: Research hub with dedicated guides on ebook and video/OTT rights-holder monitoring.
- **UI & Motion**: Dark/light theme toggle (`localStorage` persistence), sticky glass header with scroll progress and active-section tracking, mobile navigation drawer, section-scoped scroll reveals, and `prefers-reduced-motion` support.

## Structure

```text
.
├── index.html                                    # Main portfolio page
├── README.md
├── vercel.json                                   # 301 redirects from legacy /blogs, /briefs, /read, /stream routes
├── articles/
│   ├── index.html                                # Articles hub (/articles/)
│   ├── ebook-piracy-landscape/
│   │   └── index.html                            # Ebook piracy landscape article
│   └── video-ott-piracy-landscape/
│       └── index.html                            # Video and OTT piracy landscape article
└── assets/
    ├── css/
    │   ├── main.css                              # Shared layout, theme, responsive rules, and animations
    │   ├── articles.css                          # Articles hub layout
    │   ├── article.css                           # Shared article styles
    │   └── video-ott.css                         # Video and OTT article styles
    ├── js/
    │   └── app.js                                # Theme toggle, navigation, scroll UI, modal, and animations
    ├── documents/
    │   └── niyazalam_resume.pdf                  # Embedded & downloadable résumé
    └── images/
        ├── favicon.svg
        ├── profile_picture.jpg
        ├── articles-linkedin-feature-banner.png
        ├── ebook-landscape-illustration.svg
        ├── linkedin-ip-technology-research-v4.png
        ├── stream-landscape-illustration.svg
        └── read-icons/
            └── resource-placeholder.svg
```

## Local Preview

Because the pages reference root-relative paths (`/assets/...`, `/articles/`), serve the repository root over HTTP rather than opening `index.html` directly via `file://`:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then open `http://localhost:8000` (or the port printed by `serve`).
