# 💖 Viral Valentine's Proposal 2026

A modern, interactive, and viral-ready web application designed for the 2026 Valentine's season. This project allows users to generate personalized proposal links to send to their crush, featuring cute animations and an interactive "Yes/No" mechanic.

---

## 🚀 Project Flow

### 1. The Creation Phase (User)
- **Entry Point:** `https://valentine.sanchalbusiness.com/` (loads `index.html`)
- **Action:** The user visits the site, sees the "Create Your Valentine's Message" page, and enters their valentine's name.
- **Output:** The app generates a unique, shareable link containing the name as a URL hash (e.g., `.../proposal.html#Alice`).

### 2. The Proposal Phase (Recipient)
- **Entry Point:** The shared link (loads `proposal.html`).
- **Interaction:**
    - The page reads the name from the notification URL hash and displays "Will you be my valentine, [Name]?".
    - **"Yes" Button:** Triggers a celebration animation with confetti/GIFs.
    - **"No" Button:** Runs away from the cursor, making it impossible to click (playful rejection prevention).

---

## 📂 File Structure & Purpose

| File | Type | Purpose |
|------|------|---------|
| **`index.html`** | HTML | **Landing Page / Creator Tool.** The entry point where users input a name to create a link. Contains viral SEO tags. |
| **`proposal.html`** | HTML | **The Proposal.** The page the recipient sees. Contains the "Yes/No" game logic and celebration effects. |
| **`create.js`** | JS | Logic for `index.html`. Handles input validation and generates the custom link pointing to `proposal.html`. |
| **`script.js`** | JS | Logic for `proposal.html`. Handles the "No" button evasion, "Yes" click celebration, and redirects empty visits back to `index.html`. |
| **`style.css`** | CSS | Styling for the Proposal page (`proposal.html`). |
| **`create.css`** | CSS | Styling for the Creation page (`index.html`). |
| **`.htaccess`** | Config | **Critical Server Config.** Ensures the root URL loads `index.html`, manages redirects, and sets caching rules. |
| **`sitemap.xml`** | XML | SEO file listing the site's structure for search engines (Google, Bing). |
| **`cute_cat.png`** | Image | Main visual asset used on both pages. |

---

## 🛠️ Deployment Instructions

To deploy valid changes, upload **ALL** of the following files to your `public_html` or root directory:

1. `index.html`
2. `proposal.html`
3. `create.js`
4. `script.js`
5. `.htaccess`
6. `sitemap.xml`
7. `style.css` & `create.css` (if changed)

> **Note:** The `.htaccess` file is required for the root domain (`https://valentine.sanchalbusiness.com/`) to correctly serve the Create Page.
