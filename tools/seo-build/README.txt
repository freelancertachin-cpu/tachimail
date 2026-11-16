Not needed for deployment. Rebuilds <repo>/public from source-index.html.

Requirements: python3, node with Playwright (npm i -g playwright; npx playwright install chromium).

  cd tools/seo-build
  python3 build.py && python3 prerender.py && python3 split.py
  (set NODE_PATH=$(npm root -g) if node cannot find playwright)

Intermediate files go to tools/seo-build/_work/ (git-ignored); the result is written to <repo>/public/.
Google Search Console verification tag: GSC_TAG in build.py (homepage only).

Tests (serve public/ with: python3 fbserve.py <abs path to public/> 8777):  node seo_test.js ; node seo_test2.js
