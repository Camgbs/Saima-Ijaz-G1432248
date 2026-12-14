# Accessibility Audit - Edinburgh City Guide

Module: CPU4104 - Web Development  
Audit date: 13 December 2026  
Local server: http://127.0.0.1:5500/  
Testing tool: Google Chrome Lighthouse 13.5.0

## 1. Purpose of testing

The purpose of this audit was to check how accessible the Edinburgh City Guide website is on desktop and mobile devices. All five pages were tested using Lighthouse. Accessibility is important because visitors should be able to read the information, find attractions, use the search and filters, manage their favourites and complete the contact form without unnecessary difficulty.

This record supports Section 12 of the assessment brief and the accessibility, user experience and Lighthouse evidence requirements in the marking rubric. It records the results available from the tests and identifies the evidence still needed for the two accessibility improvements.

## 2. Testing environment

| Setting | Desktop | Mobile |
| --- | --- | --- |
| Date | 13 December 2026 | 13 December 2026 |
| Browser | Chromium 158.0.0.0 with DevTools | Chromium 158.0.0.0 with DevTools |
| Lighthouse version | 13.5.0 | 13.5.0 |
| Device | Emulated Desktop | Emulated Moto G Power |
| Session | Single page session | Single page session |
| Page state | Initial page load | Initial page load |
| Throttling | Custom throttling | Slow 4G throttling |
| Viewport | Not recorded for most pages; see note below | 412 x 823, DPR 1.75 (confirmed for Attractions) |
| CPU throttling | 1x slowdown (confirmed for Favourites) | 4x slowdown (confirmed for Attractions) |
| Axe version | 4.13.0 (confirmed for Favourites) | 4.13.0 (confirmed for Attractions) |
| Browser zoom | Not recorded | Not recorded |
| Folder version or Git commit | Not recorded | Not recorded |

The mobile About page report recorded a simulated network latency of 150 ms TCP RTT and throughput of 1,638.4 kb/s. The desktop Favourites report also recorded screen emulation of 412 x 823 with DPR 1.75, despite being labelled Emulated Desktop. Its device settings need checking before using it for a desktop comparison.

## 3. Lighthouse results

All results below were captured on 13 December 2026. Times are in GMT. The local URLs are listed so that the tests can be repeated on the same pages.

### 3.1 Desktop results

| Page | Local URL | Time | Passed audits | Not applicable | Accessibility score (/100) |
| --- | --- | --- | ---: | ---: | --- |
| Home | http://127.0.0.1:5500/index.html | 4:55 pm | 22 | 41 | Not recorded |
| Attractions | http://127.0.0.1:5500/attractions.html | 4:59 pm | 24 | 39 | Not recorded |
| Favourites | http://127.0.0.1:5500/favourites.html | 5:03 pm | 20 | 43 | Not recorded |
| About | http://127.0.0.1:5500/about.html | 5:05 pm | 23 | 40 | Not recorded |
| Contact | http://127.0.0.1:5500/contact.html | 5:07 pm | 23 | 40 | Not recorded |

### 3.2 Mobile results

| Page | Local URL | Time | Passed audits | Not applicable | Accessibility score (/100) |
| --- | --- | --- | ---: | ---: | --- |
| Home | http://127.0.0.1:5500/index.html | 5:14 pm | 8 | 2 | Not recorded |
| Attractions | http://127.0.0.1:5500/attractions.html | 5:19 pm | 24 | 39 | Not recorded |
| Favourites | http://127.0.0.1:5500/favourites.html | 5:21 pm | 20 | 43 | Not recorded |
| About | http://127.0.0.1:5500/about.html | 5:23 pm | 23 | 40 | Not recorded |
| Contact | http://127.0.0.1:5500/contact.html | 5:25 pm | 23 | 40 | Not recorded |

### 3.3 Review of the results

Ten test records were collected across the five pages. Attractions had 24 passed audits in both modes. Favourites had 20, while About and Contact each had 23 in both modes. These four pages also had matching counts of non-applicable audits across desktop and mobile.

The mobile Home result differs from the desktop Home result. It records only 8 passed audits and 2 non-applicable audits. The selected Lighthouse category and full report should be checked to confirm that this was an Accessibility audit. If this cannot be confirmed, the Home mobile audit should be repeated with Accessibility selected.

A non-applicable audit means that the check did not apply to the page or its content. It is not a failed audit. The number of passed audits alone does not establish an accessibility score. The numeric scores and any failed audits must be taken directly from the original reports or screenshots. The available records do not show whether all applicable checks passed, so no score or full accessibility compliance is claimed here.

## 4. Screenshot evidence

The screenshots and saved Lighthouse reports should be kept in the `evidence` folder with this file. The following filenames are suggested for the recorded tests. Each screenshot should show the Accessibility category, measured score, tested page and device setting where possible. The date, time and URL in Section 3 provide the captions for these records.

| Page | Desktop screenshot filename | Mobile screenshot filename |
| --- | --- | --- |
| Home | `home-desktop.png` | `home-mobile.png` |
| Attractions | `attractions-desktop.png` | `attractions-mobile.png` |
| Favourites | `favourites-desktop.png` | `favourites-mobile.png` |
| About | `about-desktop.png` | `about-mobile.png` |
| Contact | `contact-desktop.png` | `contact-mobile.png` |

Screenshot files have not been checked against this record. The dates of any code changes in relation to these tests are also not recorded, so the ten results cannot yet be identified as confirmed before or after tests.

For the two improvements, keep separate screenshots of the original version and revised version. For example, if both improvements are made on the Attractions page in mobile mode, use `attractions-mobile-before.png` and `attractions-mobile-after.png`. If they are made on different pages, use the relevant page name in each filename. Keep the same device mode, Lighthouse category, viewport and starting page state for each comparison.

## 5. Manual accessibility checks

Lighthouse checks many accessibility features automatically, but it cannot confirm every part of the visitor experience. The following checks are needed alongside the automated results. Manual test outcomes were not included in the available records and must be entered after testing.

| Area | Manual test | Result |
| --- | --- | --- |
| Navigation on all pages | Use Tab, Shift + Tab and Enter to move between links and check that focus is visible and follows a sensible order. | Not recorded |
| Home and About | Check that headings follow a logical order and that meaningful images have useful alternative text. | Not recorded |
| Attractions | Use the search, category filters, View Details and Add to Favourites controls without a mouse. Check any updated results or messages. | Not recorded |
| Favourites | Test both empty and populated lists. Check that remove buttons and the updated total are understandable and accessible. | Not recorded |
| Contact | Check form labels, required fields, error messages and keyboard access to the submit button. | Not recorded |
| All pages at 200% zoom | Check that text remains readable and that content and controls are not hidden or cut off. | Not recorded |
| Mobile and tablet layout | Check navigation, text size, spacing, button access and content at different screen widths. | Not recorded |

## 6. Two accessibility improvements

The assessment brief requires two examples of improvements actually made to the website, supported by before and after Lighthouse screenshots. No confirmed issues, code edits or retest results were included in the available audit records. The following two areas are suggested for investigation only. They should be replaced if different issues are found during testing.

### 6.1 Improvement 1 - Keyboard focus

Suggested page: Attractions (`attractions.html`).

Keyboard users need to see which link, button or form control is currently selected. Test the search field, filter controls, attraction details and favourites buttons using Tab and Shift + Tab. If the focus indicator is unclear or missing, improve its appearance using an appropriate `:focus-visible` rule in `style.css`. If focus is already clear, record a different genuine issue instead.

| Evidence item | Before changes | After changes |
| --- | --- | --- |
| Affected element and visitor impact | To record from manual testing | To record after the change |
| File, selector and exact code | Original code to record | Actual edited code to record |
| Screenshot, URL and test date | To record | To record |
| Device, viewport, browser and version | To record | Match baseline and record |
| Lighthouse accessibility score | To record from report | To record from repeat report |
| Keyboard test result | To record | To record |

Status: Suggested check only. No improvement is claimed until the issue, edit and retest have been documented.

### 6.2 Improvement 2 - Image alternative text or another genuine finding

Suggested page: Attractions (`attractions.html`) or Home (`index.html`).

Check whether the alternative text for each meaningful attraction photograph describes the image clearly enough for a visitor using a screen reader. Lighthouse may detect a missing alternative text attribute but cannot reliably judge whether the description is useful. If an image description is missing or unclear, update the relevant `alt` attribute in the HTML or in the JavaScript that creates the attraction card. If the descriptions are already suitable, investigate another genuine issue, such as colour contrast or contact form feedback.

| Evidence item | Before changes | After changes |
| --- | --- | --- |
| Affected element and visitor impact | To record from manual testing | To record after the change |
| File and exact code | Original code to record | Actual edited code to record |
| Screenshot, URL and test date | To record | To record |
| Device, viewport, browser and version | To record | Match baseline and record |
| Lighthouse accessibility score | To record from report | To record from repeat report |
| Manual retest result | To record | To record |

Status: Suggested check only. No improvement is claimed until the issue, edit and retest have been documented.

If a baseline audit already scores 100, keep the original result. A genuine improvement to keyboard navigation, image descriptions or another aspect of usability may not increase the Lighthouse score. In this case, record the unchanged score accurately and explain the actual difference using manual testing and supporting screenshots. Do not introduce faults just to obtain a lower baseline score.

## 7. Assessment brief and rubric coverage

| Requirement | Evidence in this record | Outstanding work |
| --- | --- | --- |
| Section 12 - Lighthouse accessibility audit | Five desktop and five mobile test records | Confirm scores and categories; attach screenshots and reports |
| Section 12 - two accessibility improvements | Two areas for investigation | Document two genuine changes and their before and after results |
| Criterion 2 - Responsive Web Design (LO3, 15%) | Desktop and mobile audit records | Confirm device settings and manually test layouts, including tablet |
| Criterion 3 - Accessibility and UX (LO3, LO4, 10%) | Automated audit counts and manual test plan | Record findings for keyboard access, alt text, contrast, navigation and suitable ARIA where needed |
| Criterion 5 - SEO, Analytics, Hosting and Deployment (LO4, 5%) | Lighthouse test records | Provide actual before and after evidence; other SEO and deployment requirements are documented separately if completed |

The audit addresses the accessibility parts of these criteria. Lighthouse results alone do not establish achievement of every part of the rubric or guarantee a particular mark.

## 8. Conclusion

The Edinburgh City Guide has recorded Lighthouse testing on all five pages in both desktop and mobile modes. Four pages returned the same passed and non-applicable audit counts in both modes. The Home mobile category and the Favourites desktop device settings need checking.


## 9. Sources

- CPU4104 Web Development, Summative Assessment: City Guide Website (June 25 brief), Section 12 and marking criteria 2, 3 and 5.
- Lighthouse 13.5.0 test records for Edinburgh City Guide, captured on 13 December 2026.
