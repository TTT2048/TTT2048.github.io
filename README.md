# Second Look

A daily five-image quiz. Decide whether each image is a real photograph or AI-generated.

## Preview

Open `index.html` in a modern browser. All images are included and the game has no runtime dependencies. For testing clipboard behavior, serve the folder on localhost or open your published HTTPS site.

## Publish on GitHub Pages

1. Create a GitHub repository or choose an existing one.
2. Copy the contents of this folder into the root of the `main` branch. Keep the `images/` folder next to `index.html`.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then **main** and **/(root)**. Save.
4. When GitHub finishes publishing, open the URL shown in **Settings → Pages**.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Add puzzles

- Add a photo to `images/` and an entry to `SECOND_LOOK_PHOTOS` in `photos.js`. Give it a unique `id`, a relative `src`, a `type` of `real` or `ai`, descriptive `alt` text, and an answer-reveal `note`. Include a `source` link for real photos.
- For a curated puzzle, add a UTC date in `YYYY-MM-DD` format to `SECOND_LOOK_DAYS` with five distinct image IDs. Other dates select five images from the pool using a deterministic date-based shuffle.
- The prototype ships with ten images. Unscheduled dates reuse the pool, so add more photos and curated dates for a longer launch run. Keep published dates and IDs stable. Editing the image pool can change unscheduled puzzles.
- A new puzzle starts at midnight UTC. Progress stays in the current browser. Answers are visible in the source code because scoring runs in the browser.

## Image credits

The viaduct, flower market, lighthouse, puffin, and cafe images were generated using OpenAI image generation. The camera photographs are from [Unsplash](https://unsplash.com/license), and their source links appear after each answer and in the final review.
