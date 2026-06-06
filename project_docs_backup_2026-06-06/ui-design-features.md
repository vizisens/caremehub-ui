# caremeHUB — UI Design Features

*Living document — updated as design evolves.*

---

## 1. Overall Philosophy

| Principle | Detail |
|-----------|--------|
| **Professional-first** | No decorative flair for its own sake. Every element serves function. |
| **Full-width usage** | Content fills 100 % of available width on every device. No artificial max-width constraints on the main chat area. |
| **White / light theme** | Background `#fff`, text `#111`. No dark screens. The app is a clinical / professional tool. |
| **No labels unless needed** | Tab labels, panel labels are left empty by default and set programmatically by the app flow. Users understand the UI. |
| **Responsive but not restrictive** | Layouts adjust gracefully; no content is ever hidden or truncated unnecessarily. |

---

## 2. Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│  HEADER  (fixed, 56 px, full width)                     │
├─────────────────────────────────────────────────────────┤
│  CHAT TAB BAR  (4 tabs, full width, below header)       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  CHAT BODY  (scrollable, full width & height)           │
│  — messages rendered as plain text lines, no bubbles   │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  PROMPT BAR  (fixed, bottom, full width)                │
└─────────────────────────────────────────────────────────┘
```

The left panel overlays the layout as a drawer; it does not push content.

---

## 3. Header

| Element | Spec |
|---------|------|
| Height | 56 px fixed |
| Background | `#ffffff`, bottom border `1px solid #e5e7eb` |
| **CH button** (top-left) | Square `32×32 px`, `background: #7c3aed`, `border-radius: 6px`, white bold text. Triggers left panel toggle. |
| **"careme"** text | `color: #d97706` (amber), `font-weight: 800` |
| **"HUB"** text | `color: #16a34a` (green), `font-weight: 800` |
| Alive indicator | `8px` green dot, pulsing glow animation |
| Profile avatar | `34×34 px` circle, gradient `#7c3aed → #06b6d4` |

---

## 4. Left Collapsible Panel

| Attribute | Spec |
|-----------|------|
| **Trigger** | CH square button in header |
| **Animation** | `translateX(-100% → 0)`, `0.28s cubic-bezier(0.4,0,0.2,1)` |
| **Width — Phone (≤ 600 px)** | `90vw` |
| **Width — Tablet / Desktop** | `50vw`, `max-width: 600px` |
| **Backdrop** | `rgba(0,0,0,0.2)`, click-outside closes panel |
| **Close button** | Top-right `×` icon inside panel |
| **Tabs** | 2 tabs, labels **empty by default**, set by app code. Active tab underlined in `#7c3aed`. |
| **Tab content** | Controlled by app; panel is a container, not a menu. |

---

## 5. Chat Tab Bar

| Attribute | Spec |
|-----------|------|
| **Count** | 4 tabs |
| **Labels** | Empty strings by default; set by app code via `chatTabLabels` prop |
| **Position** | Below header, full width, `position: sticky; top: 56px` |
| **Height** | `44 px` |
| **Active indicator** | Bottom border `2px solid #7c3aed`, text `#7c3aed` |
| **Inactive** | `color: #9ca3af`, no border |
| **Background** | `#fff`, bottom border `1px solid #e5e7eb` |

---

## 6. Chat Body — Messages

| Attribute | Spec |
|-----------|------|
| **Layout** | Full width, `padding: 0 24px`, scrollable |
| **No bubbles** | Messages are **plain text lines**, not wrapped in coloured cards or rounded boxes |
| **User messages** | Right-aligned, `font-style: italic`, `color: #1a1a2e` |
| **AI messages** | Left-aligned, normal weight, `color: #111`, `line-height: 1.7` |
| **Timestamp** | `0.7rem`, `color: #9ca3af`, shown below each message |
| **Spacing** | `gap: 20px` between message rows |
| **Scroll padding** | Bottom `padding-bottom: 80px` to clear the fixed prompt bar |

---

## 7. Prompt Bar — Resting State (Bottom)

| Attribute | Spec |
|-----------|------|
| **Position** | `fixed; bottom: 0; left: 0; right: 0` |
| **Background** | `#fff`, `border-top: 1px solid #e5e7eb` |
| **Inner container** | `max-width: 820px; margin: 0 auto; padding: 8px 16px 10px` |
| **Layout — Desktop (> 600 px)** | Single row: `[Attach] [Textarea — flex:1] [│] [Camera] [Mic] [Live] [Send]` |
| **Layout — Phone (≤ 600 px)** | Two rows: Textarea full-width on row 1; buttons evenly spread on row 2, `justify-content: space-around`, edge padding |
| **Textarea** | Single-line height `42px`, transparent background, no border, `font-size: 0.95rem` |
| **Icon buttons** | `40×40px` min hit area (phone: `48×48px`), `color: #6b7280`, hover `background: #f3f4f6` |
| **Send button** | `36px` circle, `background: #7c3aed`, disabled state `#e5e7eb` |
| **Live button icon** | `color: #ef4444` (red) |

---

## 8. Prompt Bar — Centered / Expanded State

Triggered when the user clicks / focuses the textarea.

| Attribute | Spec |
|-----------|------|
| **Backdrop** | `position: fixed; inset: 0; background: rgba(0,0,0,0.18); z-index: 199` — invisible-ish scrim, click-outside collapses |
| **Card position** | `position: fixed; top: 50%; left: 0; right: 0; transform: translateY(-50%)` |
| **Card container** | `max-width: 720px; margin: 0 auto; background: #fff; border: 1px solid #d1d5db; border-radius: 16px; box-shadow: 0 8px 40px rgba(0,0,0,0.14)` |
| **Textarea height** | `140px`, resizable vertically, light `#fafafa` background, `border: 1px solid #e5e7eb; border-radius: 10px` |
| **Buttons** | Move below textarea in a second row; icons scale up (`22px`), send button `44px` |
| **Collapse** | ESC key, click backdrop, or collapse icon (top-right of card) |
| **Phone width** | Card `width: calc(100% - 24px)` |

---

## 9. Responsive Breakpoints

| Breakpoint | Behaviour |
|------------|-----------|
| `≤ 600px` (phone) | Prompt 2-line; left panel 90vw; icon buttons `48px` min; card `calc(100% - 24px)` |
| `601px – 1023px` (tablet) | Prompt single-line; left panel 50vw; standard hit areas |
| `≥ 1024px` (desktop) | Same as tablet; chat body `max-width: 820px` inner container |

---

## 10. Colour Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#7c3aed` | CH logo, send button, active tabs |
| `--primary-hover` | `#6d28d9` | Send button hover |
| `--careme-yellow` | `#d97706` | "careme" logo text |
| `--hub-green` | `#16a34a` | "HUB" logo text |
| `--alive` | `#10b981` | Alive indicator dot |
| `--live-red` | `#ef4444` | Live conversation button |
| `--border` | `#e5e7eb` | All dividers and borders |
| `--text` | `#111111` | Primary body text |
| `--muted` | `#9ca3af` | Timestamps, placeholders, inactive tabs |
| `--bg` | `#ffffff` | All backgrounds |
| `--surface` | `#fafafa` | Textarea in expanded state |

---

## 11. Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Logo text | System / Inter | 800 | `1rem` |
| Body / messages | System / Inter | 400 | `0.95rem` |
| Timestamps | System / Inter | 400 | `0.7rem` |
| Tab labels | System / Inter | 500 | `0.88rem` |
| Placeholder | System / Inter | 400 | `0.95rem`, color `#9ca3af` |

---

## 12. Animations & Transitions

| Element | Transition |
|---------|------------|
| Left panel open/close | `transform 0.28s cubic-bezier(0.4,0,0.2,1)` |
| Left panel backdrop | `opacity 0.25s ease` |
| Icon button hover | `color 0.15s, background 0.15s` |
| Send button hover | `background 0.15s, transform 0.15s` |
| New message appear | `opacity 0 → 1, translateY(5px → 0), 0.2s ease` |
| Alive dot | Pulsing `box-shadow` glow, `2s infinite` |

---

## 13. Accessibility

- All interactive elements have `aria-label` attributes.
- CH button uses `aria-expanded` reflecting panel state.
- Tab bars use `role="tablist"` / `role="tab"` / `aria-selected`.
- Minimum touch target: `40px` desktop, `48px` phone.
- ESC key collapses centered prompt.
- Reduced-motion media query disables all transitions.

---

*Last updated: 2026-06-06*
