/* Sample content + drawing helpers shared by all prototypes. Dates and venues are placeholders. */
const EVENTS = [
  { id: "haldi", name: "Haldi", day: "Fri 12 Feb", time: "10:00 am", place: "Garden Courtyard", wear: "Yellows and white cotton", c: "#f2b01e", ink: "#3d2600", note: "Turmeric, flowers and family blessings. Wear something you can stain." },
  { id: "mehndi", name: "Mehndi", day: "Fri 12 Feb", time: "4:00 pm", place: "Poolside Lawn", wear: "Leaf greens and florals", c: "#2f6b3c", ink: "#ffffff", note: "Henna artists, chaat and music through the afternoon." },
  { id: "sangeet", name: "Sangeet", day: "Sat 13 Feb", time: "7:00 pm", place: "The Ballroom", wear: "Jewel tones that can dance", c: "#8a2166", ink: "#ffffff", note: "Both families perform, then the floor is yours." },
  { id: "wedding", name: "Wedding", day: "Sun 14 Feb", time: "9:30 am", place: "Lakeside Mandap", wear: "Traditional Indian", c: "#b3202c", ink: "#ffffff", note: "Baraat arrives first. Pheras begin at 11:00 am, followed by lunch." },
  { id: "reception", name: "Reception", day: "Sun 14 Feb", time: "7:30 pm", place: "The Grand Hall", wear: "Indian or Western formal", c: "#1d2f5f", ink: "#ffffff", note: "Dinner and a toast to the newlyweds." },
];
const eventsHTML = (f) => EVENTS.map(f).join("");
const fill = (id, h) => (document.getElementById(id).innerHTML = h);
const DAYS = Math.max(0, Math.ceil((new Date("2027-02-14T09:30:00+05:30") - new Date()) / 864e5));
document.querySelectorAll("[data-days]").forEach((e) => (e.textContent = DAYS));

const petal = (w, h, a, f, s) =>
  `<path transform="rotate(${a})" d="M0 0C${-w} ${-h * 0.3} ${-w * 0.8} ${-h * 0.75} 0 ${-h}C${w * 0.8} ${-h * 0.75} ${w} ${-h * 0.3} 0 0Z" fill="${f}" stroke="${s}" stroke-width="1"/>`;

/* open: 0 = bud, 1 = full bloom */
function lotus(x, y, r, open, cols, stroke) {
  let o = "";
  [[78, 0.8, 0], [52, 0.95, 1], [27, 1.05, 2]].forEach(([a, k, i]) => {
    [-1, 1].forEach((s) => (o += petal(r * 0.3, r * k, s * a * (0.12 + 0.88 * open), cols[i], stroke)));
  });
  return `<g transform="translate(${x} ${y})">${o}${petal(r * 0.3, r * 1.08, 0, cols[3] || cols[2], stroke)}</g>`;
}

function rsvpHTML() {
  return `<form class="rsvp">
    <label for="nm">Your name<input id="nm" required autocomplete="name"></label>
    <label for="gs">Number of guests<select id="gs"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
    <fieldset><legend>Which events will you join?</legend>${EVENTS.map((e) => `<label class="chk" for="r-${e.id}"><input type="checkbox" id="r-${e.id}"><span>${e.name}</span></label>`).join("")}</fieldset>
    <button>Send RSVP</button><p role="status"></p></form>`;
}
document.addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.querySelector("[role=status]").textContent = "This is a prototype, so nothing was sent.";
});
