// Visitor information shared by the three card pages.
const places = [
  {
    id: 'castle',
    name: 'Edinburgh Castle',
    category: 'Heritage',
    area: 'Castlehill',
    description:
      'Look up from the streets of the Old Town and the castle is hard to miss. Its stone walls rise straight out of Castle Rock.',
    detail:
      "Start at the upper end of the Royal Mile. Before heading up, check the castle's visitor guide for tickets, entry arrangements and the access guide.",
    alt: 'Edinburgh Castle above the wooded slopes of Castle Rock',
    source: 'https://www.edinburghcastle.scot/plan-your-visit/',
  },
  {
    id: 'museum',
    name: 'National Museum of Scotland',
    category: 'Museum',
    area: 'Chambers Street',
    description:
      'Walk into the bright Grand Gallery, then choose a path through Scottish history, science or the natural world.',
    detail:
      'Use the museum map to pick one collection before you arrive. The Scottish galleries and the natural world galleries make very different first stops.',
    alt: "White balconies overlook the museum's tall Grand Gallery",
    source: 'https://www.nms.ac.uk/national-museum-of-scotland',
  },
  {
    id: 'seat',
    name: "Arthur's Seat",
    category: 'Outdoors',
    area: 'Holyrood Park',
    description:
      'A volcanic hill gives Edinburgh a skyline of its own. From the park, the streets give way to open grass and rock.',
    detail:
      'Choose your route using the official Holyrood Park information. Check path notices before setting out and decide whether a summit walk suits your group.',
    alt: "Grassy and rocky slopes of Arthur's Seat in Holyrood Park",
    source: 'https://www.historicenvironment.scot/visit/all/holyrood-park/',
  },
  {
    id: 'garden',
    name: 'Royal Botanic Garden Edinburgh',
    category: 'Outdoors',
    area: 'Inverleith',
    description:
      'Tree-lined paths and plant collections offer a quieter side of the city, north of the New Town.',
    detail:
      'Look at the garden map before choosing an entrance. Check the current garden notices if a particular collection or glasshouse is the reason for your visit.',
    alt: 'Glass Palm House behind planting in the Royal Botanic Garden',
    source: 'https://www.rbge.org.uk/visit/royal-botanic-garden-edinburgh/',
  },
  {
    id: 'gallery',
    name: 'Scottish National Gallery',
    category: 'Art',
    area: 'The Mound',
    description:
      'Step off the Mound and into a collection of Scottish and European paintings beside Princes Street Gardens.',
    detail:
      "Look for National when using the galleries' website. National, Portrait and Modern are different venues, so check which building holds the work you want to see.",
    alt: 'Aerial view of the National Gallery buildings beside the gardens',
    source: 'https://www.nationalgalleries.org/visit/scottish-national-gallery',
  },
  {
    id: 'mile',
    name: 'Royal Mile',
    category: 'Heritage',
    area: 'Old Town',
    description:
      "Follow the Old Town's historic spine from the castle towards Holyrood. Narrow closes lead away from the busy main street.",
    detail:
      "Choose a direction before you start. From the castle end you head downhill towards the Palace of Holyroodhouse, with St Giles' Cathedral along the way.",
    alt: 'Historic stone buildings facing the High Street on the Royal Mile',
    source: 'https://edinburgh.org/neighbourhoods/the-royal-mile/attractions/',
  },
];
