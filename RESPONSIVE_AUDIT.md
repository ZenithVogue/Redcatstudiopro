# Responsive Overflow Audit

| File | Selector | Viewport | Issue | Fix |
|---|---|---:|---|---|
| `style.css` | `.main-content` | 1024/834/768/430/390/360 | Flex child could force page-width overflow | Added `min-width:0` and `overflow-x:hidden`. |
| `style.css` | `.dashboard-grid` | 1024 and below | Two columns became too narrow/overlapped | Grid stacks to one column below 1024px. |
| `style.css` | `.tabs-nav`, `.btn-group` | 430/390/360 | Segmented controls exceeded card width | Added touch horizontal scrolling and non-shrinking labels. |
| `style.css` | `.card-title`, `.upload-row`, `.header-right` | 834 and below | Long Burmese labels/buttons overflowed rows | Added wrapping, gaps, and zero-width children. |
| `style.css` | `.auth-backdrop`, `.auth-card` | 430/390/360 | Auth card could exceed phone viewport | Added 16px backdrop padding, max height, and scrollable card. |
| `style.css` | `.icon-button`, preview controls | all widths | Icon controls shrank in tight rows | Reserved 40px square minimums. |
| `style.css` | `.caption-wrapper`, `.video-preview` | all widths | Draggable caption could escape preview | Preview clips overflow and caption drag is clamped. |
