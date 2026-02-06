const events = [
  {
    title: "Live Music Concert",
    category: "music",
    date: "2026-03-10",
    image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"
  },
  {
    title: "Tech Conference",
    category: "tech",
    date: "2026-03-18",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df"
  },
  {
    title: "Football Tournament",
    category: "sports",
    date: "2026-04-01",
    image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d"
  },
  {
    title: "AI Workshop",
    category: "education",
    date: "2026-04-12",
    image: "https://images.unsplash.com/photo-1677442135136-760c813028c0"
  }
];

let selectedEvent = null;

const eventList = document.getElementById("eventList");

// Render Events
function renderEvents(category = "all") {

  eventList.innerHTML = "";

  events
    .filter(event => category === "all" || event.category === category)
    .forEach(event => {

      const col = document.createElement("div");
      col.className = "col-md-4 mb-4";

      col.innerHTML = `
        <div class="card shadow-sm event-card h-100">
          <img src="${event.image}" class="card-img-top">
          <div class="card-body">
            <h5>${event.title}</h5>
            <p>📅 ${event.date}</p>
            <p class="text-muted">${event.category.toUpperCase()}</p>
            <button class="btn btn-primary w-100" onclick="openRSVP('${event.title}')">RSVP</button>
          </div>
        </div>
      `;

      eventList.appendChild(col);
    });
}

// Category Buttons
document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    renderEvents(btn.dataset.category);
  });
});

// Open RSVP Modal
function openRSVP(title) {
  selectedEvent = title;
  const modal = new bootstrap.Modal(document.getElementById("rsvpModal"));
  modal.show();
}

// Submit RSVP
function submitRSVP() {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (!name || !email) return alert("Fill all fields");

  let rsvps = JSON.parse(localStorage.getItem("rsvps")) || [];

  rsvps.push({
    event: selectedEvent,
    name,
    email
  });

  localStorage.setItem("rsvps", JSON.stringify(rsvps));

  alert("RSVP Submitted!");

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";

  bootstrap.Modal.getInstance(document.getElementById("rsvpModal")).hide();
}

// Initial Load
renderEvents();
