# Badminton Finder — UI design specification

**Design handoff · December 2026 · v1.0**

This document records the design direction, approved visual mockups, proposed responsive behavior, and release priorities. It is a design reference, not a codebase. The project owner intends to implement the site personally as a software engineering learning and portfolio project.

## 1. Product goal

Help badminton players choose a racket based on their actual needs rather than expecting them to understand technical product specifications.

- **New players:** make balance, shaft flex, weight, skill demand, and price understandable.
- **Experienced players:** help find an alternative to a racket that no longer suits their playstyle.
- **Future:** identify a racket from a photo, then connect the identification to catalog details and recommendations.

The interface should feel like an editorial sports website, not a generic dashboard or e-commerce clone. It is not a store: the recommendation, explanation, and cross-brand comparison are the main value.

## 2. Scope and page map

| Page or state | Priority | Suggested route |
|---|---|---|
| Home | Launch | / |
| Browse rackets | Launch | /browse |
| Racket details | Launch | /rackets/:id |
| Recommendation quiz (5 steps) | Launch | /quiz |
| Quiz matching popup | Launch | Within quiz |
| Quiz results | Launch | /quiz/results |
| Racket comparison (up to 3) | Planned; include at launch if time permits | /compare |
| About / methodology | Suggested supporting page | /about |
| Scanner upload and photo preview | Future release | /scan |
| Scanner analysis popup | Future release | Within scan |
| Scanner results and alternative matches | Future release | /scan/results |
| Personal performance history / current-racket feedback | Future exploration | TBD |

**Firm launch requirements from the owner:** Browse and Quiz. Homepage, product details, and results support those flows. Camera/AI scanning is explicitly a later release. Comparison was designed and approved; its precise release milestone has not been agreed. The About page, URL names, and responsive breakpoints are proposed implementation decisions rather than final requirements.

At launch, present only working actions. The eventual homepage shows three cards; the launch homepage can show the two live cards at equal widths. Do not expose a broken Scan action. If showing a preview of Scan before release, clearly label it as planned and do not imply it works.

## 3. Visual direction

### Foundations

| Token | Value | Usage |
|---|---|---|
| Paper | #F7F7F4 | Main page, text panels |
| Navy | #0B2035 | Headings, primary labels, buttons, rules |
| White | #FFFFFF | Product packshots, option surfaces |
| Secondary text | #40546A | Descriptions and supporting labels |
| Divider | #BAC4CB | Thin borders and separators |
| Selected surface | #E8EDF1 | Chosen quiz options |
| Stat fill | #244967 | Performance and fit bars |
| Stat track | #DDE4E8 | Inactive portions of bars |

- **B / Court White** is the chosen homepage concept. Navy is an accent and text color, not the dominant background.
- Clean, square-edged cards and buttons; thin rules instead of lots of rounded boxes or shadows.
- Strong, tall typography balanced by regular-weight body text. Keep secondary headings lighter, especially in the racket details view.
- Professional, genuine badminton photography and manufacturer's product packshots. Avoid AI-style artwork and heavy decorative gradients.
- Do not add filler labels, promotional badges, invented testimonials, or non-functional decorations.
- Use consistent card geometry, photo aspect ratios, spacing, and arrow affordances.

### Typography

| Role | Font | Suggested desktop size | Suggested mobile size |
|---|---|---|---|
| Logo / wordmark | Barlow Condensed Bold | 30–32px | 24px |
| Page titles | Bebas Neue Regular | 54–68px | 36–43px |
| Card titles | Bebas Neue Regular | 30–49px | 22–29px |
| Section titles | Barlow Condensed Regular | 28–33px | 24–27px |
| Body | Inter Regular | 15–17px | 14–16px |
| Supporting metadata | Inter Regular | 13–14px | 12–14px |
| Buttons | Inter Regular | 15–16px | 14–16px |

Use these as guidelines, not rigid constraints. Let long model names wrap. Keep text readable with adequate contrast and line spacing. Small labels in mockups may need to grow on narrow screens.

### Layout system

- Desktop reference canvas: 1440px wide; page content around 1268px wide, centered with ~86px side margins.
- Mobile reference: 390px wide with 20px margins.
- Suggested spacing scale: 4, 8, 12, 16, 20, 24, 32, 48, 64px.
- Header: wordmark on left, navigation on right, thin bottom rule, understated active-tab underline.
- Mobile: wordmark and accessible menu button. Menu should expose Home, Browse, Quiz, About if built, and Scan only when available.
- Proposed breakpoints: below 600px, mobile layouts; 600–1023px, intermediate layouts; 1024px and above, desktop. Adjust after testing real content rather than enforcing exact thresholds.
- All controls should be keyboard accessible with visible focus and generous tap targets (aim for at least 44 × 44 CSS px). Keep color-independent selection/status cues. Respect prefers-reduced-motion.
- Primary buttons use navy with white text; secondary buttons use a thin navy border. Arrows identify navigation but are not separate required clicks.

## 4. Motion system (approved direction)

### Card hover and entrance

Apply the combined A+C treatment consistently to navigable homepage, browse, alternate recommendation, and related-racket cards where appropriate:

- Photo zoom: approximately 1.05×, clipped to the image frame.
- Card lift: about 5px upwards; subtle navy-tinted shadow.
- Arrow moves 4px to the right; thin navy underline expands into a stronger accent.
- Duration: about 300ms; ease in/out. Reverse cleanly on pointer exit.
- First appearance: modest fade and upward slide, staggered by approximately 50–90ms for a small card group. Suggested entrance: 250–350ms and 8px displacement.
- No layout shift; avoid animation on every scroll event or rerender. Keyboard focus reveals the action equally well.
- Touch screens: replace hover-only behavior with brief press feedback; a single tap must navigate rather than require a second tap.

### Ordinary loading and transitions

Simple skeleton cards or image placeholders for catalog data; preserve card layout. Filter updates should be subtle and should never reset search, scroll, or selection unexpectedly. Show an empty-state message and clear-filter action if there are no matches. Provide a retry action when a request fails.

### Distinct loading popups

Reserve more expressive loading for the quiz and scanner. Use an off-white modal over a dimmed page, staged status with check marks, and a segmented progress indicator. Fade/slide it into place. Show stage names only when the matching or recognition process genuinely reaches them; a fast result should not be artificially delayed to finish a decorative animation. If progress cannot be measured, indicate indeterminate activity honestly.

Support cancellation, failure and retry. Keep keyboard focus in an open modal and restore focus when dismissed; do not trap a user behind an unfinished request. With reduced motion, show stable progress text and bars without looping or sweeping effects.

## 5. Desktop screens

### Home — approved

**Reference:** Badminton-Finder-Homepage-Approved.png and Badminton-Finder-Homepage-Hover-Mockup.gif.

Three equal-width, tall photographic cards in the eventual full version. Each image dominates the card; headline, concise description, directional arrow, and thin divider sit in the lower text area.

| Card | Copy | Photo direction |
|---|---|---|
| Browse rackets | Explore rackets by brand, budget, and playstyle. | Rackets and shuttlecock on a court |
| Find my racket | Take a quick quiz to find a racket that suits you. | Player in motion on court |
| Scan a racket (future) | Upload a photo to identify your racket. | Racket/shuttlecock close-up with subtle viewfinder corners |

No oversized introductory hero above these cards. They are the hero.

### Browse rackets — approved

**Reference:** Badminton-Finder-Browse-Page-Draft.png.

- Title, short description, search field, filter row, count, and sort dropdown. 
- Filter by brand, budget, balance, weight and skill level; clear filters action. Define sorting choices based on the actual catalog fields.
- Three columns on desktop; model card contains genuine product photo, brand, racket name, listed price (if available), quick facts, arrow.
- Choose a consistently framed photo, with the entire racket visible. Product images should never distort.
- Selecting a card opens its details. Filters, query and sort should persist on returning to Browse.
- Loading, empty, data unavailable, and error states must be supported. Missing price/specs should display as unavailable, not guessed.

### Racket details — approved revised profile

**Reference:** Badminton-Finder-Racket-Details-Profile-Draft.png.

- Breadcrumb / back to browse; left-side gallery with thumbnails; details on the right.
- Brand/series, model, price with source context, descriptive plain-language introduction.
- Four segmented performance bars: Power, Swing speed, Control, Skill demand. Pair each with its qualitative label. (Skill demand is not a quality score: a higher bar means more demanding.)
- Specs: balance, weight/grip variant, shaft flex, recommended string tension, followed by additional specifications where available.
- “Is this racket right for you?”: ideal player or playstyle, and trade-offs.
- Manufacturer or retailer link if verified. Do not style this as a checkout button.
- For genuinely unavailable performance data, display unknown or omit the corresponding bar; use defensible documented criteria for any derived ratings.

### Recommendation quiz — approved direction

**Reference:** Badminton-Finder-Recommendation-Quiz-Draft.png.

Five steps, one question at a time. Segmented progress, title, concise hint, large radio-style answer cards, back and continue. A genuine relevant badminton photo sits beside the question on desktop. Selected option gets a light blue surface, navy outline, and selected radio.

| Step | Subject | Options / guidance |
|---|---|---|
| 1 | Skill level | Beginner, Intermediate, Advanced, Not sure |
| 2 | Playstyle | Attacking, Defensive, All-around, Not sure |
| 3 | Match format | Singles, Doubles, Both, Not sure (proposed wording) |
| 4 | Racket feel | Power-focused, Fast handling, Balanced, Not sure (proposed wording) |
| 5 | Budget | Under $100, Up to $200, Up to $300, No set budget (mockup options; clarify range semantics) |

Steps 1 and 2 were visually drafted and the matching popup shows the budget step. Steps 3 and 4 are proposed from the profile in the approved results screen. The exact questions and recommendation logic need to be confirmed during implementation.

Keep answers when navigating back. Disable Continue until an option is selected (unless explicitly skippable). The last action is “Find my racket.” Allow editing answers from results.

### Quiz matching popup — approved

**Reference:** Badminton-Finder-Quiz-Loading-Mockup.gif.

Title: “Finding your racket”. Show summarized player profile and three compact candidate packshots (cross-brand). A subtle highlighted candidate card may advance as matching runs. Stages: matching playstyle, checking preferences and budget, ranking racket matches. Completion: “Matches ready” and a clear View results action. Show meaningful stages only; no fabricated actual processing.

### Quiz results — approved

**Reference:** Badminton-Finder-Quiz-Results-Draft.png.

- Header: “Your racket matches”, answer summary, Edit answers.
- Large **Best match** recommendation with photo, name, price, fit indicator, View racket details.
- Explain why it fits the user: e.g., attacking style, rear-court power, within budget. Include a real trade-off.
- “Your fit breakdown”: Playstyle, Skill level, Racket feel, Budget.
- Alternative matches: different strengths and trade-offs, not just a list ordered by price. Add to compare where enabled.
- The 86%, 81%, 76%, and component percentages in the mockups are illustrative. If percentages are used in production, explain the scoring method, enforce a consistent scale, and distinguish recommendation fit from measured performance. An explicitly defined qualitative match may be preferable until the scoring system is mature.
- If catalog coverage is sparse or preferences conflict, explain the limitation and invite the user to revise answers. Do not manufacture matches.

### Compare rackets — approved design

**Reference:** Badminton-Finder-Racket-Comparison-Draft.png.

- Select up to three rackets; clearly indicate count and offer removal / clear selection.
- Align photos, names, price and fit, then performance profile bars and technical specifications.
- “Only show differences” hides identical fields without misrepresenting unknown values as equal.
- On desktop, all chosen rackets sit in comparable columns. Same scales for all performance bars. Include practical best-use-case descriptions.
- On mobile, show two racket columns and allow horizontal swiping or explicit Next/Previous controls for the third; keep field labels legible and rows aligned.
- With no quiz profile, skip personalized fit percentages. Do not invent match scores.

### Scanner — future release, approved visual direction

**References:** Badminton-Finder-Racket-Scanner-Draft.png, Badminton-Finder-Scanner-Loading-Mockup.gif, Badminton-Finder-Scan-Results-Draft.png.

1. Upload state: choose a photo or use camera. Offer optional close-up of brand/model lettering. Show photo tips: full racket, model markings, good lighting. Indicate supported formats and size limits after they are defined.
2. Preview: display photo and crop guides, replace action, optional model close-up, and Scan racket. If camera permission fails, support file upload.
3. Loading: dim the preview, display its photo with an animated blue scan line and viewfinder corners. Stages: checking photo quality, reading racket markings, comparing racket models. Cancel scan and retry if needed.
4. Results: side-by-side input photo and catalog match, likely model, identification confidence, clear instruction to verify printed model markings, alternative candidates, product details link. If uncertain, request a clearer model close-up or show no confident match.

Identification confidence and **player recommendation fit are different concepts**. Use a confidence value only if the recognition system provides a meaningful calibrated metric. The “Possible match” bar and same product photo used as example input are simulated design examples. Never imply verification or exact model recognition when visually similar variants cannot be distinguished. Define photo privacy, retention and permission handling before building this feature.

## 6. Mobile layouts — approved direction

| Screen | Mobile adaptation |
|---|---|
| Home | Stacked wide photographic cards; one-tap navigation. Full future mockup includes Scan. |
| Browse | Two-column product grid, full-width search, Filters and Sort controls. Filters can open as an accessible sheet or panel. |
| Details | Name/price and swipeable gallery first, then profile, specifications, player fit and source link in a vertical flow. |
| Quiz | Small photo strip, one question, large answer choices, anchored Back and Continue bar that does not cover content. |
| Matching popup | Fit within viewport with scroll if needed; keep cancel/close accessible. |
| Results | Best match first, why it fits and trade-off, fit bars and alternatives farther down the page. |
| Compare | Two aligned columns; accessible horizontal next/previous for additional racket. |
| Scan (future) | Camera-first action, photo picker alternative, touch-friendly preview and full-width actions. |

The mobile boards show the first 844px of each scrollable view, not the entire page. Continue below the viewport for sections shown in desktop mockups. The board labels are presentation annotations, not part of the final website.

## 7. Reusable component inventory

These are design requirements, not prescribed implementation details:

- Shared header/navigation and page container.
- Image-led feature card and product card.
- Search field, filter controls, sort selector.
- Image gallery, price metadata, performance stat bar with label.
- Quiz progress, selectable answer card, back/continue controls.
- Matching/scan modal, stage indicator and status icon, loading skeleton.
- Recommendation card, reason/trade-off list, compare selection and table.
- Photo uploader, photo preview, scan guide and confidence display (future).
- Reusable empty, error, retry, and unavailable states.

## 8. Final visual reference index

The handoff ZIP contains the following reference files under `mockups/`:

| File | Use |
|---|---|
| Badminton-Finder-Homepage-Approved.png | Chosen Court White homepage |
| Badminton-Finder-Homepage-Hover-Mockup.gif | Approved combined hover animation |
| Badminton-Finder-Browse-Page-Draft.png | Desktop catalog |
| Badminton-Finder-Racket-Details-Profile-Draft.png | Final revised detail layout |
| Badminton-Finder-Recommendation-Quiz-Draft.png | Quiz steps 1 and 2 |
| Badminton-Finder-Quiz-Loading-Mockup.gif | Quiz matching animation |
| Badminton-Finder-Quiz-Results-Draft.png | Personalized results |
| Badminton-Finder-Racket-Comparison-Draft.png | Comparison |
| Badminton-Finder-Racket-Scanner-Draft.png | Future upload and preview |
| Badminton-Finder-Scanner-Loading-Mockup.gif | Future scan animation |
| Badminton-Finder-Scan-Results-Draft.png | Future recognition result |
| Badminton-Finder-Mobile-Explore.png | Home / Browse / details |
| Badminton-Finder-Mobile-Quiz.png | Quiz / matching / results / compare |
| Badminton-Finder-Mobile-Scanner.png | Future scanner flow |

Use the current revised profile and combined hover GIF; older A/B design alternatives and standalone effect experiments are not the selected direction.

## 9. Photography and data notes

The reference designs are private concept mockups using real stock photography and product images. These do not establish the right to reuse those images publicly. Obtain appropriate licenses/permissions, keep source attribution records, and replace any assets whose permission cannot be verified. Do not hotlink assets without permission.

Homepage photo source pages retained from the original mockup:
- Browse: https://unsplash.com/photos/badminton-rackets-and-shuttlecock-on-red-court-with-sunlight-WI1rcfuoSTU
- Quiz: https://unsplash.com/photos/badminton-player-jumping-in-indoor-court-sxwRpLJTuXc
- Scan: https://unsplash.com/photos/white-shuttlecock-on-brown-and-black-badminton-racket-placed-on-floor-UR_mNYmpwco

The catalog examples draw on Yonex manufacturer imagery and Victor / Li-Ning product listings. The source CDN photo URLs retained during design are included in `reference-photo-sources.txt` where available; source credit and license verification remain outstanding. For production, independently verify price, model, variant, specifications, availability and date/source. Fonts shown in mockups are Bebas Neue, Barlow Condensed and Inter; obtain official font distributions and preserve their licenses.

## 10. Suggested implementation order (learning-focused)

- [ ] Set up shared colors, typography, spacing and navigation.
- [ ] Build a responsive two-card launch homepage and implement the hover/tap behavior.
- [ ] Create the Browse catalog and product card, then search and filters.
- [ ] Create the individual racket details page and profile component.
- [ ] Build the 5-step quiz with state and validation.
- [ ] Develop and test transparent recommendation logic.
- [ ] Build results and genuine loading/error states.
- [ ] Add comparison if time allows; otherwise place it on the next milestone.
- [ ] Test mobile layouts, keyboard navigation, reduced motion, slow requests, empty data.
- [ ] Verify catalog sources, image permissions and responsiveness before deployment.
- [ ] Later: scanner capture and recognition, then performance history if useful.

### Acceptance checks

- The approved navy/off-white editorial visual style is consistent.
- Homepage cards, search/filter results, product navigation, quiz selection/back, and results work with keyboard and touch.
- Text wraps on model names and at small widths; no unintended clipping or horizontal page overflow except the deliberate comparison panel.
- No gameplay expertise is required to understand quiz questions and product trade-offs.
- Scores, product specs, prices, and status indicators accurately reflect available data, not illustrative mock numbers.
- Quiz results explain the recommendations, and unknown/conflicting data is acknowledged.
- Future Scan controls are not presented as functional at launch.
- The implementation does not claim unsupported recognition or analytics.

## Handoff message for the coding chat

> This is my approved UI design spec for Badminton Finder. I want to build it myself as a portfolio and learning project. Use the attached mockups as the visual target, but guide me in small steps and explain the reasoning. Don't generate the entire website or all of the code for me unless I ask. Start with the two launch features (Browse and Quiz), build shared components incrementally, and keep the camera scanner as a future milestone. Check my existing repository structure and help me decide the next task before changing files.
