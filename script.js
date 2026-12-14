// All pages share the same storage keys when served from the same address.
const page = document.body.dataset.page;
const list = document.querySelector('#places');
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const notice = document.querySelector('#notice');
const savedKey = 'edinburgh.favourites';
const viewsKey = 'edinburgh.detailViews';

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    notice.textContent = 'Browser storage is unavailable. Changes will last only on this page.';
  }
}

function readSaved() {
  const stored = read(savedKey, []);
  return new Set(
    places
      .filter((place) => Array.isArray(stored) && stored.includes(place.id))
      .map((place) => place.id),
  );
}

let saved = readSaved();
let views = Number(read(viewsKey, 0)) || 0;

function updateCount() {
  document.querySelector('.total').textContent = saved.size;
  const activity = document.querySelector('#views');
  if (activity) activity.textContent = views;
}

function updateButton(button, place) {
  const label = saved.has(place.id) ? 'Remove from favourites' : 'Add to favourites';
  button.textContent = label;
  button.setAttribute('aria-label', label + ': ' + place.name);
}

function createCard(place) {
  const card = document.querySelector('#place-template').content.firstElementChild.cloneNode(true);
  const photo = card.querySelector('img');
  photo.src = 'images/' + place.id + '.webp';
  photo.alt = place.alt;
  card.querySelector('.meta').textContent = place.category + ', ' + place.area;
  card.querySelector('h2, h3').textContent = place.name;
  card.querySelector('.description').textContent = place.description;

  const panel = card.querySelector('.panel');
  panel.id = 'detail-' + place.id;
  panel.querySelector('p').textContent = place.detail;
  panel.querySelector('a').href = place.source;
  const details = card.querySelector('.details');
  details.setAttribute('aria-controls', panel.id);
  function updateDetailsLabel() {
    details.textContent = panel.hidden ? 'View details' : 'Hide details';
    details.setAttribute('aria-label', details.textContent + ': ' + place.name);
    details.setAttribute('aria-expanded', String(!panel.hidden));
  }
  updateDetailsLabel();
  details.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    updateDetailsLabel();
    if (!panel.hidden) {
      views = Number(read(viewsKey, views)) + 1;
      write(viewsKey, views);
    }
  });

  const button = card.querySelector('.save');
  updateButton(button, place);
  button.addEventListener('click', () => {
    const removing = saved.has(place.id);
    if (removing) saved.delete(place.id);
    else saved.add(place.id);
    notice.textContent =
      place.name + (removing ? ' removed from favourites.' : ' saved to favourites.');
    write(savedKey, [...saved]);
    updateCount();
    updateButton(button, place);
    if (page === 'favourites') {
      const next = card.nextElementSibling || card.previousElementSibling;
      card.remove();
      document.querySelector('#empty').hidden = saved.size > 0;
      (next?.querySelector('.save') || document.querySelector('#empty a')).focus();
    }
  });
  return card;
}

function renderPlaces() {
  if (!list) return;
  let visible = places;
  if (page === 'index') visible = places.slice(0, 3);
  if (page === 'favourites') {
    visible = places.filter((place) => saved.has(place.id));
    document.querySelector('#empty').hidden = visible.length > 0;
  }
  if (search) {
    const normalise = (text) => text.toLowerCase().replace(/[\u2019']/g, '');
    const query = normalise(search.value.trim());
    visible = places.filter((place) => {
      const words = [place.name, place.category, place.area, place.description].join(' ');
      return (
        normalise(words).includes(query) && (!category.value || place.category === category.value)
      );
    });
    document.querySelector('#results').textContent = visible.length
      ? visible.length + (visible.length === 1 ? ' place found.' : ' places found.')
      : 'No places match. Try another word or reset the filters.';
  }
  list.replaceChildren(...visible.map(createCard));
}

if (search) {
  for (const name of new Set(places.map((place) => place.category))) {
    category.add(new Option(name, name));
  }
  search.addEventListener('input', renderPlaces);
  category.addEventListener('change', renderPlaces);
  document.querySelector('#reset').addEventListener('click', () => {
    search.value = '';
    category.value = '';
    renderPlaces();
    search.focus();
  });
}

function refreshState() {
  saved = readSaved();
  views = Number(read(viewsKey, 0)) || 0;
  updateCount();
  renderPlaces();
}
refreshState();
window.addEventListener('storage', refreshState);
window.addEventListener('pageshow', (event) => {
  if (event.persisted) refreshState();
});

const form = document.querySelector('#enquiry');
if (form) {
  const fields = [...form.querySelectorAll('input, textarea')];
  const feedback = document.querySelector('#feedback');
  function validate(field) {
    let error = '';
    if (!field.value.trim()) {
      error = {
        name: 'Enter your name.',
        email: 'Enter your email address.',
        message: 'Write a short enquiry.',
      }[field.id];
    } else if (field.validity.typeMismatch) {
      error = 'Enter an email address such as name@example.com.';
    }
    document.querySelector('#' + field.id + '-error').textContent = error;
    field.setAttribute('aria-invalid', String(Boolean(error)));
    return !error;
  }
  form.addEventListener('input', (event) => {
    feedback.textContent = '';
    if (event.target.getAttribute('aria-invalid') === 'true') validate(event.target);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      feedback.textContent = 'Check the highlighted fields.';
      invalid[0].focus();
    } else {
      feedback.textContent =
        'Your enquiry passed the checks. This practice form has not sent a message.';
    }
  });
}
