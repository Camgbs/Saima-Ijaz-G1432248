# Discover Edinburgh - Final Website Test Record

Module: CPU4104 - Web Development

Project: Edinburgh City Guide

Tools used: Visual Studio Code, Live Server, Google Chrome and Lighthouse.

Testing methods: Manual testing, responsive layout testing, keyboard testing and Lighthouse accessibility audits.

## 1. Website testing

The five pages tested were Home, Attractions, Favourites, About and Contact. The website was opened through Live Server in Google Chrome.

| Test ID | Feature | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- |
| T01 | Website pages | All five pages open without errors. | All five pages opened correctly. | Pass |
| T02 | Navigation | Links open the correct pages. | All navigation links worked. | Pass |
| T03 | Attraction cards and images | Six Edinburgh attractions and their images are displayed. | All six attractions and images were displayed. | Pass |
| T04 | Search | Matching attractions are displayed. | The search returned matching attractions. | Pass |
| T05 | Category filter | Only attractions from the selected category are shown. | The correct attractions were displayed. | Pass |
| T06 | Search and filter together | Results match both the search and selected category. | The correct results were displayed. | Pass |
| T07 | Reset filters | All six attractions are displayed again. | All six attractions were displayed. | Pass |
| T08 | View and Hide Details | Extra information can be opened and closed. | Both actions worked correctly. | Pass |
| T09 | Add to Favourites | The selected attraction is saved. | The attraction was saved. | Pass |
| T10 | Remove from Favourites | The selected attraction is removed. | The attraction was removed. | Pass |
| T11 | Favourites counter | The total changes when an attraction is added or removed. | The counter updated correctly. | Pass |
| T12 | Local storage | Saved attractions remain after refreshing the page. | The saved attractions remained available. | Pass |
| T13 | Empty favourites list | A message appears when no attractions are saved. | The correct message appeared. | Pass |
| T14 | Contact form validation | Empty or invalid details are rejected. | Form validation worked correctly. | Pass |
| T15 | Valid contact form | A confirmation message appears for valid details. | The confirmation message appeared. | Pass |
| T16 | Mobile layout | The website adjusts to a mobile screen. | The mobile layout displayed correctly. | Pass |
| T17 | Tablet layout | The website adjusts to a tablet screen. | The tablet layout displayed correctly. | Pass |
| T18 | Desktop layout | The website displays correctly on a larger screen. | The desktop layout displayed correctly. | Pass |
| T19 | Keyboard navigation | Tab and Shift + Tab move between interactive elements. | Keyboard navigation worked correctly. | Pass |
| T20 | Keyboard controls | Links and buttons can be used with the keyboard. | The keyboard controls worked. | Pass |
| T21 | Keyboard focus | Focus is visible and follows a logical order. | Focus was visible and followed the correct order. | Pass |
| T22 | Keyboard traps | Users can move away from each interactive element. | No keyboard traps were found. | Pass |
| T23 | Button styling | The attraction buttons are clear and consistent. | The appearance of both buttons was improved. | Pass |
| T24 | Footer consistency | A consistent footer appears on all five pages. | The footer displayed correctly on every page. | Pass |
| T25 | Student ID privacy | The student ID is not visible on the website. | The student ID was removed from the website. | Pass |
| T26 | Lighthouse accessibility | Before and after accessibility audits are completed. | Both audits were completed. | Pass |

The contact form uses client-side validation only. The confirmation message does not mean that an enquiry has been sent to a server.

## 2. Improvements made during testing

### Improvement 1 - Attraction buttons

Before: The View Details and Add to Favourites buttons needed clearer and more consistent styling.

Change: The button styling was updated in the website stylesheet.

After: Both buttons have a clearer and more consistent appearance. Visitors can identify the actions more easily.

Retest: The buttons continued to work after the change.

Evidence: Before and after screenshots of the attraction buttons. Record the exact styling change and any relevant contrast or keyboard focus test result alongside the screenshots.

### Improvement 2 - Footer consistency and privacy

Before: The footer appeared only on the Home page and included the student ID.

Change: A consistent footer was added to all five pages, and the student ID was removed from the website.

After: The pages have a consistent layout, and the student ID is no longer displayed publicly on the website.

Retest: The footer was checked on all five pages.

Evidence: Before and after screenshots showing the footer changes. Any personal information should be hidden in the evidence before it is published.

### Accessibility evidence

The button change improves usability. To count it as an accessibility improvement, record the specific accessibility issue addressed and the result of the retest, such as improved contrast or a clearer keyboard focus indicator, if applicable.

The footer change improves consistency and privacy. Removing a student ID is not an accessibility improvement by itself. If the footer change also resolved a genuine accessibility issue, record that issue and its retest result. Otherwise, a separate accessibility improvement must be made and recorded.

The assessment brief requires two examples of improvements that enhance accessibility. Only actual changes and test results should be recorded.

## 3. Lighthouse audit record

The before and after audits were completed in Google Chrome. The actual scores, page names and screenshot filenames should be entered from the saved reports.

| Audit information | Before | After |
| --- | --- | --- |
| Page and local URL | To record | To record |
| Date and Chrome version | To record | To record |
| Device setting and viewport | To record | To record |
| Accessibility score | To record | To record |
| Screenshot filename | To record | To record |
| Relevant finding and result | To record | To record |

Use the same page and audit settings when comparing results. Keep the original before and after screenshots in the evidence folder. Check all five pages during the final audit and record the results below.

| Page | Final accessibility score | Screenshot filename |
| --- | --- | --- |
| Home (index.html) | To record | To record |
| Attractions (attractions.html) | To record | To record |
| Favourites (favourites.html) | To record | To record |
| About (about.html) | To record | To record |
| Contact (contact.html) | To record | To record |

Lighthouse results should be supported by manual checks. A score of 100 does not prove that every accessibility requirement has been met.

## 4. Testing summary

| Description | Result |
| --- | --- |
| Recorded tests | 26 |
| Tests passed | 26 |
| Tests failed | 0 |
| Pass rate for recorded tests | 100% |
| Functionality testing | Passed |
| Responsive layout testing | Passed |
| Keyboard testing | Passed |
| Student ID removed from visible pages | Completed |
| Website improvements made | 2 |
| Lighthouse scores and screenshot details | To record |

## 5. Assessment criteria and learning outcomes

| Assessment criterion | Learning outcome | Evidence in this record |
| --- | --- | --- |
| Criterion 1 - Technical Implementation and Website Functionality (30%) | LO1, LO2 | HTML pages, navigation, CSS styling and JavaScript functionality tests. |
| Criterion 2 - Responsive Web Design (15%) | LO3 | Mobile, tablet and desktop layout tests. |
| Criterion 3 - Accessibility and UX Principles (10%) | LO3, LO4 | Keyboard navigation, visible focus, button usability and accessibility improvements. |
| Criterion 4 - Web Design Best Practices (10%) | LO4 | Consistent button styling and footer layout. |
| Criterion 5 - SEO, Analytics, Hosting and Deployment (5%) | LO4 | Local testing through Live Server and Lighthouse audit evidence. |

The tests provide evidence for these criteria but do not cover every requirement. The website code, README, GitHub repository and recorded presentation provide further evidence.

## 6. Final checks before submission

- Record the actual Lighthouse scores and screenshot filenames.
- Confirm two genuine accessibility improvements with before and after evidence.
- Check meaningful image alt text, colour contrast, heading order, form labels and layout at 200% zoom.
- Check the website in another browser and record the result. Check for broken links, missing images and JavaScript console errors.
- Check HTML validity, page titles, meta descriptions, Open Graph tags and any simple analytics implemented for the project.
- Check that the README contains working instructions for opening the website.
- Check that no student ID appears in public project files, screenshots or GitHub history.
- Include the evidence folder in the final project submission and demonstrate the main features in the recorded presentation.

## 7. Conclusion

The Edinburgh City Guide was tested for functionality, responsive design, keyboard accessibility and ease of use. All 26 recorded tests passed. The attraction buttons were restyled, the footer was made consistent across the five pages, and the student ID was removed from the visible website. The affected features were tested again after the changes.

The Lighthouse reports and manual test evidence support the testing record. The final accessibility evidence and any outstanding checks need to be completed before submission.
