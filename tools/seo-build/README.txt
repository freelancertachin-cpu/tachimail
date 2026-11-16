Not needed for deployment. Rebuild order (paths are the ones used in the authoring sandbox, edit ROOT/SRC at the top of each script):
  python3 build.py && python3 prerender.py && python3 split.py
Tests (serve public/ with: python3 fbserve.py <abs path to public/> 8777):  node seo_test.js ; node seo_test2.js
