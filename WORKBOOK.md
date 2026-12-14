# Edinburgh project notes

## Site layout

Home introduces three places. Attractions lists all six and lets visitors search by name, area, category or description. Favourites holds the saved list. About Edinburgh includes city information, photo credits and a count of detail panels opened. Contact contains a practice enquiry form.

The mobile and desktop sketches are in media/wireframes.html. Visitors can search, read details and save a place without leaving the listing.

## HTML and CSS

Each page has a header, navigation, main content, footer and one main heading. The current navigation link uses aria-current="page". Each attraction card uses a button to open details and a link to visit the official website.

styles/style.css contains the shared layout. Navigation uses Flexbox so links can wrap. The card list uses Grid to keep columns aligned. It has one column below 42rem, two from 42rem and three from 64rem. At the default font size, test 671 and 672 pixels for the first change and 1023 and 1024 for the second.

## Search and favourites

js/places.js holds the attraction records. In js/script.js, createCard fills the HTML template with one record. renderPlaces checks both the search text and the category before displaying matches.

1. Open Attractions, type museum and select Museum. The National Museum of Scotland should appear.
2. Switch to Outdoors with the same search. Check the empty result, then reset the filters.
3. Open the museum details. The button should announce its expanded state. Each opening adds one to the activity count on About Edinburgh.
4. Save the museum and refresh the page. Its ID is stored in localStorage so the same browser can restore it.
5. Open Favourites and remove the museum. If the list is empty, keyboard focus should move to the link back to Attractions.

## Accessibility and testing

Use Tab to reach the skip link and move through the filters. Try submitting an empty enquiry. Check that focus moves to the first invalid field and that its error clears after correction. A valid enquiry shows a confirmation on the page.

Compare each page title and description. At 390, 768 and 1280 pixels, check the number of columns, the navigation and the width of the form. Record observations in evidence/TEST_RECORD.csv. The audit record in evidence/AUDIT.md has space for screenshots, changes and retest results.

## Submission

Include the five pages, styles, scripts, photographs, credits, README, wireframes and completed test evidence. Upload the project files to the assigned GBS Computing - Jun 25 Students repository. Download a fresh copy and open the home page to check the submitted paths. Record an individual demonstration lasting 8 to 10 minutes and check the sound and code size on playback.

## Nine-minute demonstration plan

| Time | Show on screen | Explain in your own words |
|---|---|---|
| 0:00-0:45 | Home and a phone wireframe | Who the guide serves and the single visitor task you designed around. |
| 0:45-1:45 | Home HTML and a rendered card | LO1. Identify nav, main and the heading hierarchy. Explain why the details button has a different job from the official-site link. |
| 1:45-3:15 | The full museum journey | LO2. Search, filter, open details, save, refresh, open Favourites and remove. Pause so the viewer sees the count return to zero. |
| 3:15-4:30 | places.js, createCard and save handler | Trace the museum ID from its record into the Set, localStorage and the navigation count. Explain why a refresh still works. |
| 4:30-5:30 | Listing at phone, tablet and desktop widths | LO3. Show a breakpoint and justify the number of columns using card readability. |
| 5:30-6:40 | Contact errors and keyboard focus | LO4. Submit an empty form, fix one field and show why the error is linked to that input. Explain what a successful submission actually does. |
| 6:40-7:50 | Two measured accessibility changes | Show your own before and after evidence. Name the affected element, the code edit and the difference it made to a visitor. |
| 7:50-8:35 | About counter, page head and sources | Demonstrate one extra detail opening and explain exactly what the counter measures. Explain your title and image credit choices. |
| 8:35-9:00 | Final site and test record | State one design decision you made, one issue you verified and one improvement suggested by your own testing. |

### Viva practice

1. Why does selecting Outdoors while searching for museum give zero results? Show the condition in renderPlaces.
2. What would happen if you kept a Set in memory and removed the storage calls? Predict the result after a refresh.
3. How does a keyboard user know where they are after deleting their last favourite? Demonstrate it.
4. Why count detail openings instead of unique visitors? Explain what your data can support.
5. How could a Lighthouse score stay the same while keyboard usability improves? Use one real observation from your audit.

## Marking criteria and evidence

| Criterion | Weight | File or feature | Demonstration | Evidence to collect |
|---|---:|---|---|---|
| Technical implementation and functionality, LO1-2 | 30% | Five HTML pages, places.js and script.js | Complete museum journey, failed search, reset and form corrections | Test record, working demo and console check |
| Responsive web design, LO3 | 15% | styles/style.css, .grid and media queries | Resize the same listing at 390, 768 and 1280px | Three labelled views and breakpoint observations |
| Accessibility and UX, LO3-4 | 10% | Labels, skip link, focus rules, live results | Navigate by keyboard and recover from an error | Keyboard test and two documented improvements |
| Web design best practices, LO4 | 10% | Shared data, reusable card template, local images and README | Trace one record from data to visible card | Folder view, code excerpt and image credits |
| SEO, analytics, hosting and deployment, LO4 | 5% | Page metadata, About counter, local launch and evidence folder | Show unique titles, increment counter and reproduce local launch | Before/after Lighthouse screenshots, metadata and measured count |
| Individual presentation content and technical justification, LO1-4 | 20% | Timed walkthrough above | Explain why Grid, DOM events, storage and error focus suit the visitor | Individual recording with live examples and decisions |
| Presentation delivery and professionalism | 10% | Rehearsal and final recording | Speak clearly, enlarge code, move deliberately and finish within 8-10 minutes | Playable recording and checked duration |
