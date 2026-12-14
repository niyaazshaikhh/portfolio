# Niyazalam Shaikh — Portfolio

Static personal portfolio and blog site built with plain HTML, CSS, and JavaScript, configured for deployment on Vercel.

## Overview

- **Portfolio (`/`)**: Hero introduction, About, Selected Work (`ScanMyBill` & `DeskMate`), Toolkit, Journey, Contact (with email copy and phone), and an inline résumé PDF modal.
- **Blog (`/blog/`)**: Blog hub with monitoring posts on ebook and video/OTT rights-holder landscapes.
- **UI & Motion**: Dark/light theme toggle (`localStorage` persistence), sticky glass header with scroll progress and active-section tracking, mobile navigation drawer, section-scoped scroll reveals, and `prefers-reduced-motion` support.

## Structure

```text
.
├── index.html                                    # Main portfolio page
├── README.md
├── vercel.json                                   # 301 redirects from legacy /articles, /blogs, /briefs, /read, /stream routes
├── blog/
│   ├── index.html                                # Blog hub (/blog/)
│   ├── ebook-piracy-landscape/
│   │   └── index.html                            # Ebook piracy landscape post
│   └── video-ott-piracy-landscape/
│       └── index.html                            # Video and OTT piracy landscape post
└── assets/
    ├── css/
    │   ├── main.css                              # Shared layout, theme, responsive rules, and animations
    │   ├── blog.css                              # Blog hub layout
    │   ├── post.css                              # Shared blog post styles
    │   └── video-ott.css                         # Video and OTT post styles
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

Because the pages reference root-relative paths (`/assets/...`, `/blog/`), serve the repository root over HTTP rather than opening `index.html` directly via `file://`:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then open `http://localhost:8000` (or the port printed by `serve`).
