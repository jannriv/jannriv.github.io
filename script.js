const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 760px)');

function setMenuOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

function syncMenu() {
  menu.hidden = !mobile.matches;
  setMenuOpen(false);
}

syncMenu();
mobile.addEventListener('change', syncMenu);
menu.addEventListener('click', () => {
  setMenuOpen(menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false);
    menu.focus();
  }
});

for (const link of document.querySelectorAll('[data-service]')) {
  const url = new URL(link.href);
  url.searchParams.set('service', link.dataset.service);
  link.href = url.href;
}

const form = document.querySelector('#inquiry');
if (form) {
  const select = document.querySelector('#kind');
  const messageField = document.querySelector('#message');
  const selected = new URLSearchParams(location.search).get('service');

  if (Array.from(select.options).some(option => option.value === selected)) {
    select.value = selected;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const message = messageField.value.trim();
    if (!message) {
      messageField.focus();
      return;
    }

    const email = document.querySelector('.email').href;
    const subject = encodeURIComponent('Website enquiry: ' + select.value);
    const body = encodeURIComponent('Hello,\n\nI would like help with: ' + select.value + '\n\n' + message + '\n\n');
    location.href = email + '?subject=' + subject + '&body=' + body;
    document.querySelector('#status').textContent =
      'If your email app did not open, use the email address shown on this page.';
  });
}

const detail = document.querySelector('#detail');
function openLinkedDetail() {
  if (detail && location.hash === '#detail') {
    detail.open = true;
  }
}
openLinkedDetail();
window.addEventListener('hashchange', openLinkedDetail);

const decisions = {
  intro: [
    "A shorter introduction",
    "The old homepage put my background in a large panel. I moved it to About and kept the main introduction to one sentence."
  ],
  work: [
    "The project moves up",
    "The original homepage placed Selected work below the introduction and background. This layout puts a project directly below the opening headline."
  ],
  services: [
    "Three links to the details",
    "The homepage lists new sites, fixes and content updates in full-width rows that are easy to tap on a phone."
  ]
};
const hotspots = document.querySelectorAll("[data-decision]");
const noteTitle = document.getElementById("note-title");
const noteBody = document.getElementById("note-body");
for (const hotspot of hotspots) {
  hotspot.addEventListener("click", () => {
    const [title, body] = decisions[hotspot.dataset.decision];
    for (const option of hotspots) {
      option.setAttribute("aria-pressed", String(option === hotspot));
    }
    noteTitle.textContent = title;
    noteBody.textContent = body;
  });
}
