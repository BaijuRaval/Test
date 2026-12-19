# Performance (measured, software WebGL, 2 CPUs)
Transfer ~1.3-1.6 MB first load (video opening 2.3 MB). Entry JS ~563 kB (190 kB gzip); three (520 kB) and rive (377 kB) load lazily. Load 1.2-1.8 s. JS heap 14-19 MB. Avg frame 16.7 ms mobile, 20-23 ms desktop (software GL; real GPUs faster). 0 console errors, no horizontal overflow, in all 8 openings.
Tips: webp photos, mp3 <600 KB, `hero3d:"none"` + `particles:"none"` for very low-end devices; Stage3D already lowers quality adaptively and pauses when hidden.
Re-run: node scripts/test_site.mjs
