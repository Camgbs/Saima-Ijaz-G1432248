# Edinburgh Field Guide
A five-page city guide for someone planning a first visit. Visitors can search six attractions and save places for later. WORKBOOK.md covers design, testing and the recorded demonstration.

## Open the project on Windows
1. Right-click the ZIP and choose Extract All. Open Visual Studio Code.
2. Choose File, then Open Folder. Select the extracted Edinburgh folder that contains index.html.
3. If you have the Live Server extension, right-click index.html, then Open with Live Server. If needed, install Live Server by Ritwick Dey from the VS Code Extensions panel.
4. Alternatively, if Python is installed, open Terminal, then New Terminal in the project folder and run `py -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000/index.html. Press Ctrl+C in that terminal when finished.
5. Keep the same browser, address and port when testing. Browser storage belongs to that origin. The server only serves static files. The website needs no build, packages, account or backend.

## Project map
```text
Edinburgh/
  index.html          Home, main banner and three featured places
  attractions.html    Complete list, combined search and filter
  favourites.html     Persistent shortlist and removal
  about.html          City introduction, detail-view count and photo credits
  contact.html        Practice enquiry form
  styles/style.css    Shared mobile-first stylesheet
  js/places.js        Six attraction records and official visitor links
  js/script.js        DOM events, storage and validation
  images/             castle.webp, museum.webp, seat.webp, garden.webp, gallery.webp, mile.webp
  media/wireframes.html   Labelled planning sketches for mobile and desktop
  evidence/TEST_RECORD.csv
  evidence/AUDIT.md
  WORKBOOK.md         Build stages, explanations, checks, recording plan and rubric
  README.md
```
The five pages share styles/style.css. Keep their folders together when moving the site.

## Features and storage
A visitor can combine a search with a category, open and close details, follow official links, and add or remove each place. The site stores a list of saved IDs and one aggregate count of panel openings in this browser. It records no search terms, email addresses or enquiry text. About Edinburgh shows the count. This is a local demonstration of analytics, not a count of individual visitors.

## Visitor information
Visitor information and official attraction websites:

- Edinburgh Castle - https://www.edinburghcastle.scot/plan-your-visit/
- National Museum of Scotland - https://www.nms.ac.uk/national-museum-of-scotland
- Arthur's Seat - https://www.historicenvironment.scot/visit/all/holyrood-park/
- Royal Botanic Garden Edinburgh - https://www.rbge.org.uk/visit/royal-botanic-garden-edinburgh/
- Scottish National Gallery - https://www.nationalgalleries.org/visit/scottish-national-gallery
- Royal Mile - https://edinburgh.org/neighbourhoods/the-royal-mile/attractions/
- City background - https://www.visitscotland.com/places-to-go/edinburgh

## Image credits
Local derivatives are resized and converted to WebP. Each remains under its source licence. Cards also use a CSS crop.

| Local file | Original on Wikimedia Commons | Photographer | Licence |
|---|---|---|---|
| images/castle.webp | [Edinburgh Castle from the North.JPG](https://commons.wikimedia.org/wiki/File:Edinburgh_Castle_from_the_North.JPG) | Kim Traynor | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| images/museum.webp | [NMoS Opening day view into the Grand Gallery 02.jpg](https://commons.wikimedia.org/wiki/File:NMoS_Opening_day_view_into_the_Grand_Gallery_02.jpg) | Brian McNeil | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| images/seat.webp | [Arthur's Seat, Edinburgh.JPG](https://commons.wikimedia.org/wiki/File:Arthur%27s_Seat%2C_Edinburgh.JPG) | Kim Traynor | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| images/garden.webp | [Palm House, Royal Botanic Garden Edinburgh.JPG](https://commons.wikimedia.org/wiki/File:Palm_House%2C_Royal_Botanic_Garden_Edinburgh.JPG) | Ham | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| images/gallery.webp | [Scottish National Gallery - aerial - 2025-04-19 01.jpg](https://commons.wikimedia.org/wiki/File:Scottish_National_Gallery_-_aerial_-_2025-04-19_01.jpg) | 瑞丽江的河水 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| images/mile.webp | [High Street, Edinburgh.JPG](https://commons.wikimedia.org/wiki/File:High_Street%2C_Edinburgh.JPG) | Kim Traynor | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
