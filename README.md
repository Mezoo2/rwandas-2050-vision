# Rwanda's Vision 2035 & 2050 — Website

A fully decorated, animated single-page website about **Rwanda's Vision 2050** (and 2035 milestones), its benefits to the world and community, and a comparison with **Saudi Vision 2030** (including why Saudi delayed parts of its vision).

## Features

- **Animated hero** with staggered fade-in and floating background shapes
- **Button animations** — ripple effect and scale on every button press
- **Scroll-triggered animations** for sections and cards
- **Tabs**: Comparison table (Rwanda vs Saudi), “Why Saudi delayed”, and Key takeaways
- **Media section** with placeholders for animation videos — replace with YouTube/Vimeo iframes if desired
- **Responsive layout** with mobile menu
- **Header** that hides on scroll down and reappears on scroll up

## How to run

Open `index.html` in a browser, or serve the folder with any static server:

```bash
# Examples:
npx serve .
# or
python -m http.server 8000
```

## Adding real videos

In `index.html`, find the `.media-placeholder` divs in the **Explore & Learn** section. To embed a YouTube video:

1. Replace a `.media-placeholder` block with an iframe, e.g.:

```html
<div class="media-embed">
  <iframe
    src="https://www.youtube.com/embed/VIDEO_ID"
    title="Rwanda Vision 2050"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>
```

2. Add to `styles.css`:

```css
.media-embed {
  aspect-ratio: 16/9;
  width: 100%;
}
.media-embed iframe {
  width: 100%;
  height: 100%;
  border: none;
  border-radius: var(--radius-lg);
}
```

## Sources

- Rwanda: [Vision 2050](https://vision2050.minecofin.gov.rw/)
- Saudi: [Vision 2030](https://www.vision2030.gov.sa/en)

Content is for educational and informational purposes.
