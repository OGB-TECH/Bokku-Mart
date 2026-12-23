# Bokku Mart — Code Review Corrections 2

**Branch reviewed:** `sub-clear-branch` (commit `28129d8`)
**Date:** 2026-12-23
**Previous review:** `correction.md` on `sub-branch`

**Verdict:** ⚠️ Very good progress, but not finished yet. Most of the first review has been fixed. What remains is mainly the media queries, plus a few broken links and images.

---

## 1. What You Fixed Well ✅

- Every commit now uses the `feat:` format and has a clear message.
- The header and footer are shared by all six pages through `navigation.js`.
- The menu text is readable, and there is a mobile menu that also closes with the Escape key.
- The Suppliers, Landlord & Agencies, Locations and About pages are built.
- The carousel plays automatically, and its arrows are on screen on phones.
- Moving the large-screen breakpoint from 1441px to 1700px fixed the header on screens from 1441px to 1699px.
- The placeholder job pop-ups now have real content, and the social links go to real pages.

---

## 2. Media Queries

**How this was checked:** all six pages were opened in Microsoft Edge at 12 screen sizes, from 320px to 1920px wide. The wide sizes were checked again after your latest commit (`28129d8`).

**Verdict:** ⚠️ Phones in portrait mode look good apart from some overlapping sections. The main problems are on **tablets and small laptops (769px to about 1200px)** and at **1700px and above**.

| Width | Result |
|---|---|
| 320–768px | Mostly good. Some sections overlap (2.4), and Suppliers scrolls sideways at 320px (2.3) |
| 769–900px | ❌ Mobile header with desktop page content. Home and Suppliers scroll sideways |
| 901–1024px | ❌ Menu text wraps onto two lines. Home and Suppliers scroll sideways |
| 1280–1699px | ✅ Good |
| 1700px and above | ❌ The logo runs into the yellow border |
| Phone turned sideways (667×375) | ❌ The logo runs out of the header, and the footer overflows |

### 2.1 Header height uses `vh` (high)

**Files:** `css/components/header.css:5, 176, 404`, and `padding-top` on `main` in every page's CSS

`vh` depends on the **height** of the window, but these media queries check its **width**. The header therefore changes size for the wrong reason:

- At 1700×900, the blue area ends at 61px but the logo ends at 81px, so the logo sits on top of the yellow border. Changing the breakpoint from 1441px to 1700px only moved this problem to wider screens; the `9vh` height is the real cause.
- On a phone turned sideways, the blue area is only 30px high and the logo ends at 50px.
- On an 820×1180 tablet, the header is 118px high, with the logo stuck at the top and empty blue space below.

The page's `padding-top` is also typed separately in each file (`9vh`, `10vh`, `15vh`, `18vh`), so it doesn't always match the header. At 820px, this leaves an empty gap of 59px to 94px below the header.

**Fix:** set the height once, in pixels, and use it everywhere.

```css
/* variables.css */
:root {
    --header-height: 100px;
}

@media screen and (max-width: 1200px) {
    :root {
        --header-height: 70px;
    }
}

/* header.css */
#main-header {
    height: var(--header-height);
    top: 0;
    left: 0;
}

.navbar {
    height: 100%;
    padding: 0 5%;
}

/* every page */
main {
    padding-top: var(--header-height);
}
```

Then delete the other `height: ...vh` rules on `#main-header` and the other `padding-top: ...vh` rules on `main`. Also change the `padding: 20px 6%` on `.navbar` in the 1700px media query to `padding: 0 6%`.

### 2.2 The breakpoints don't match (high)

The header and footer switch to mobile at **900px**, but the pages switch at **768px**. Between 769px and 900px, users get a mobile header with a desktop page.

The full menu also needs more space than 901px. At 912px and 1024px, "Work With Us", "Partner With Us" and "About Us" wrap onto two lines.

**Fix:**
- In `header.css:171`, change `max-width: 900px` to `max-width: 1200px`, so tablets and small laptops get the hamburger menu.
- Write down the breakpoints you choose (for example 768px, 1200px and 1700px) in a comment in `variables.css`, and use the same ones in every file.

### 2.3 Pages scroll sideways (high)

**Home, 769px to about 1024px:** the arrows are at `left: -60px` and `right: -60px` in `home.css`, and only the 768px media query corrects them. On tablets they are cut off by the edge of the screen.

**Fix:** put safe values in the main CSS, and remove the `-10px` values in `home/media-query.css:87` and `:93`.

```css
.prev-btn { left: 5px; }
.next-btn { right: 5px; }
```

**Suppliers:** `.container` has a fixed width of `630px` (`suppliers.css:157`), so at 820px the page is 1026px wide. It is also `350px` on mobile (`media-query/suppliers.css:78`), which is too wide for a 320px phone.

**Fix:** let the box fit its column, and let the text decide the height. Remove the fixed sizes in the media queries too, including `width: 900px` at line 158.

```css
.container {
    width: 100%;
    height: auto;
}
```

### 2.4 Sections overlap on mobile (high)

At 768px and below, content runs over the section that follows it:

| Page | Overlap |
|---|---|
| Suppliers | 55px to 71px |
| Landlord & Agencies | 9px to 21px |
| About | 8px to 13px, over the footer, at 667px and 768px |
| Work With Us | The banner is cut off by up to 58px on short screens |

**Cause:** `gap: 3%`, `gap: 5%` and `gap: 8%`. When the columns stack, the gap becomes vertical, and a percentage of an automatic height makes the content taller than its box.

**Fix:** use pixels for the gap in the mobile media queries of all three pages.

```css
.suppliers-section,
.suppliers-section-2 {
    grid-template-columns: 1fr;
    gap: 20px;
}
```

Do the same for `.about-section`, `.landlord-intro` and `.property-requirements`.

For Work With Us, change `.work-banner { height: 22vh; }` to `height: auto`, because the image already has its own height (`media-query/work-with-us.css:16`).

### 2.5 The pop-up's X button is in the wrong place (medium)

**File:** `css/pages/work-with-us.css:165`

On screens wider than 768px, the X isn't at the top right of the pop-up. At 1024px it is close to the middle. The heading is `position: fixed` with `width: 38%`, which is 38% of the *screen*, not of the pop-up. The mobile version already uses `sticky` and works well.

**Fix:** use the same approach everywhere, and remove `width: 25%` and `height: 5vh` from the 1700px media query.

```css
.job-dialog-heading {
    position: sticky;
    top: 0;
    width: 100%;
    height: auto;
    background: var(--primary-color);
}

.job-dialog-body {
    margin-top: 10px;
}
```

### 2.6 Footer height (medium)

**File:** `css/components/footer.css:4, 39, 62`

`height: 24vh`, `20vh` and `15vh` are too small on short screens. The content overflows by 45px on a phone turned sideways, and by 8px at 1700×900.

**Fix:** remove all three heights. The existing `padding: 20px 0` is enough.

### 2.7 Smaller points (low)

- **Hamburger button too small:** it is `18px` by `12px`, which is hard to tap. Make the button at least `44px` by `44px` and keep the lines small inside it.
- **Justified text:** `text-align: justify` with extra `word-spacing` leaves large gaps between words on narrow columns. Use `text-align: left` and remove the `word-spacing`.
- **Missing bracket:** `js/media-query/work-with-us.js:11` has `"(max-width: 768px"`. Browsers accept it, but it should be `"(max-width: 768px)"`. The variable name `mobileScreenn` also has an extra "n".
- **Folder structure:** the home page's file is in `css/home/`, while the others are in `css/media-query/`. Keep them together.

---

## 3. Images

### 3.1 Images that will break online (high)

The filenames start with a capital letter, but the HTML uses a small one. Windows ignores the difference, but most web servers don't, so these images will be missing once the site is online.

| File | HTML uses | Real filename |
|---|---|---|
| `about.html:92` | `store4.jpg` | `Store4.jpg` |
| `landlord-and-agencies.html:62` | `store2.jpg` | `Store2.jpg` |
| `suppliers.html:88` | `store3.jpg` | `Store3.jpg` |
| `suppliers.html:93` | `store5.jpg` | `Store5.jpg` |

**Fix:** rename the files with Git. Windows may not notice a change of capital letters, so do it in two steps for each file:

```bash
git mv assets/images/Store2.jpg assets/images/temp.jpg
git mv assets/images/temp.jpg assets/images/store2.jpg
```

### 3.2 Phones download both sets of images (high)

The home page has smaller mobile images, which is a good idea. But the large ones are still in `src`, so the browser starts downloading them before the JavaScript switches them. In the test, a phone-sized screen downloaded all four large images (about **14 MB**) **and** all four mobile images (about 1 MB).

**Fix:** use `<picture>`, which downloads only the image that is needed. `js/home/media-query.js` can then be deleted.

```html
<picture>
    <source media="(max-width: 768px)"
            srcset="../../assets/images/mobile/home-card-1-1.jfif">
    <img src="../../assets/images/home-card-1.jpeg" alt="Bokku Mart truth">
</picture>
```

Do the same for the Work With Us banner. Also compress the four large images to under about 300 KB each.

---

## 4. Unfinished Features

- **(High) The Apply button goes nowhere:** `work-with-us.html:357` links to `#application`, but nothing on the page has that `id`. Add an application form or link to an email address.
- **(High) The Contact page is empty:** `contact.html` is 0 bytes and isn't in the menu, but the README lists a Contact page and a contact form. Build it, or remove it from the README.
- **(High) Wrong map locations:** in `js/pages/locations.js`, Ikeja, Surulere and Ikorodu all have the same coordinates, so their pins sit on top of each other. The Lekki pin is also far north of Lekki. Look up the correct coordinates for each store.
- **(Medium) The store search does nothing:** the search box and its button on the Locations page have no JavaScript.
- **(Medium) "Show more" does nothing:** the `#show-more-stores` button (`locations.html:169`) has no JavaScript either.
- **(Medium) Supplier email links don't work:** at `suppliers.html:128` and `:150`, `href=""` just reloads the page. Use `href="mailto:purchasing@atreos.com"`.
- **(Medium) Store names in map pop-ups can't be read:** `.map-popup h3` (`locations.css:107`) is white text on a white pop-up. Use `var(--text-secondary)`.

---

## 5. Clean-up (low)

- `header.css:32`: `align-items: right` is not valid CSS. Use `center`.
- `footer.html:38`: the year still says 2024.
- `work-with-us.html:178`: "safe and efficiently" should be "safely and efficiently".
- `work-with-us.html:192`: "Logistic Manager" should be "Logistics Manager".
- `work-with-us.html:31` and `:370`: remove the old "Add the same header..." and "Add the same footer..." comments.
- **Empty files:** `buttons.css`, `forms.css`, `contact.css`, `about.js`, `contact.js`, `suppliers.js`, `landlord-and-agencises.js` (also misspelled) and `validations.js`. Use them or delete them, and remove any `<link>` or `<script>` that loads a deleted file.
- **README:** explain that the site only works through Live Server, because the header and footer are loaded with `fetch`. Also add the team members' names.

---

## Summary — Priority Fix List

1. Use one `--header-height` in pixels instead of `vh` (2.1).
2. Make the breakpoints match, and show the hamburger menu up to 1200px (2.2).
3. Stop the sideways scrolling on Home and Suppliers (2.3).
4. Change the percentage gaps to pixels so sections don't overlap (2.4).
5. Rename the `Store` images to lowercase (3.1).
6. Use `<picture>` and compress the home page images (3.2).
7. Fix the Apply button, Contact page and map locations (4).
8. Fix the pop-up's X button and the footer height (2.5, 2.6).
9. Finish the remaining features and the clean-up (4, 5).

**Before you say it's done:** open every page in the browser's device toolbar (F12, then Ctrl+Shift+M) at 320, 375, 768, 820, 1024, 1280, 1440, 1700 and 1920px. Check that nothing scrolls sideways, overlaps or gets cut off.
