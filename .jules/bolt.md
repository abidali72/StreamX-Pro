## 2025-03-26 - React.memo and Native Lazy Image Loading in Streaming Cards
**Learning:** In list-heavy UI layouts (like video/movie carousels), wrapping list item components (`Card`) in `React.memo` and adding native `loading="lazy"` / `decoding="async"` attributes to card images significantly reduces re-renders during state updates and avoids main thread blocks during image decoding.
**Action:** Always check list rendering components for `React.memo` and ensure image assets below the fold utilize `loading="lazy"` and `decoding="async"`.
