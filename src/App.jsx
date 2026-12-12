
import React, { useMemo, useState } from "react";
import {
  suites,
  amenities,
  sharedFacilities,
  nearbyPlaces,
  packages,
  reviews,
  faqs,
  MESSENGER
} from "./data";
import "./styles.css";

const roomImages = import.meta.glob(
  "./assets/rooms/**/*.{jpg,jpeg,png,webp,avif}",
  { eager: true, query: "?url", import: "default" }
);

function getRoomPhotos(folder) {
  return Object.entries(roomImages)
    .filter(([path]) => path.includes(`/rooms/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, image]) => image);
}

const money = (amount) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0
  }).format(amount);

function messengerLink(message = "Hello! I would like to inquire about your staycation units.") {
  return `${MESSENGER}?text=${encodeURIComponent(message)}`;
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Units", "#suites"],
    ["Amenities", "#amenities"],
    ["Gallery", "#gallery"],
    ["Rates", "#availability"],
    ["Location", "#location"],
    ["FAQs", "#faq"]
  ];

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <span className="brand-mark">D</span>
        <span>
          <strong>DimpzDhel Staycation</strong>
          <small>Staycation in Tagaytay</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a
          className="nav-cta"
          href={messengerLink()}
          target="_blank"
          rel="noreferrer"
        >
          Book Now
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  const heroPhotos = getRoomPhotos("T3-1202");
  const heroImage = heroPhotos[11];

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="eyebrow">YOUR TAGAYTAY GETAWAY</span>
        <h1>
          Your perfect
          <br />
          Tagaytay escape
          <br />
          <em>awaits.</em>
        </h1>
        <p>
          Experience comfort, relaxation, and unforgettable moments in our
          thoughtfully furnished staycation units at SMDC Wind Residences.
          Whether you're planning a family getaway, a romantic escape, or simply
          need a break from the busy city, we have a space waiting for you.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#suites">
            Explore Our Units
          </a>
          <a className="btn btn-outline" href={messengerLink()} target="_blank" rel="noreferrer">
            Inquire Now
          </a>
        </div>
        <div className="hero-note">
          <span>✦</span> Comfortable stays at SMDC Wind Residences, Tagaytay
        </div>
      </div>

      <div className="hero-image-wrap">
        {heroImage ? (
          <img src={heroImage} alt="Tagaytay staycation unit interior" />
        ) : (
          <div className="image-placeholder">Your Tagaytay getaway</div>
        )}
        <div className="hero-image-label">
          <strong>Stay, relax, and enjoy.</strong>
          <span>Make your Tagaytay moments memorable.</span>
        </div>
      </div>
    </section>
  );
}


function Suites({ onSelect }) {
  return (
    <section className="section suites-section" id="suites">
      <SectionHeading
        eyebrow="FIND YOUR SPACE"
        title="Choose your stay"
        description="Explore our three fully furnished units at SMDC Wind Residences, each designed for a comfortable Tagaytay getaway."
      />

      <div className="suite-grid">
        {suites.map((suite) => {
          return (
            <article className="suite-card" key={suite.id}>
              <div className="suite-card-image">
                {suite.galleryCover ? (
                  <img
                    src={suite.galleryCover}
                    alt={suite.name}
                  />
                ) : (
                  <div className="image-placeholder">
                    {suite.name}
                  </div>
                )}

                <span className="image-tag">
                  {suite.theme}
                </span>
              </div>

              <div className="suite-card-body">
                <span className="eyebrow">
                  {suite.brand}
                </span>

                <h3>{suite.name}</h3>

                <p>{suite.description}</p>

                <div className="suite-meta">
                  <span>⌂ {suite.tower}</span>
                  <span>◷ {suite.stayDuration}</span>
                  <span>⌖ {suite.floor}</span>
                </div>

                <button
                  className="btn btn-primary full-btn"
                  onClick={() => onSelect(suite.id)}
                >
                  View Unit Details
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}



function UnitDetails({ selectedId, setSelectedId }) {
  const suite = suites.find((item) => item.id === selectedId) || suites[0];

  const detailGroups = [
    ["Bedroom", suite.bedroom],
    ["Bathroom", suite.bathroom],
    ["Kitchen", suite.kitchen],
    ["Unit Features", suite.features],
    ["House Rules", suite.rules]
  ];

  return (
    <section className="section details-section" id="unit-details">
      <SectionHeading
        eyebrow="A CLOSER LOOK"
        title="Inside your chosen unit"
        description="Discover the features and essentials included in your stay."
      />

      <div className="unit-selector">
        {suites.map((item) => (
          <button
            key={item.id}
            className={
              selectedId === item.id
                ? "unit-tab active"
                : "unit-tab"
            }
            onClick={() => setSelectedId(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="details-intro">
        <div>
          <span className="eyebrow">{suite.brand}</span>

          <h3>{suite.name}</h3>

          <p>{suite.description}</p>

          <div className="details-facts">
            <span>{suite.theme}</span>
            <span>{suite.floor}</span>
            <span>{suite.stayDuration}</span>
          </div>

          <p className="checkin-info">
            <strong>Check-in:</strong> {suite.checkin}
            <br />
            <strong>Check-out:</strong> {suite.checkout}
          </p>
        </div>

        <div className="details-photo">
          {suite.galleryCover ? (
            <img
              src={suite.galleryCover}
              alt={`${suite.name} interior`}
            />
          ) : (
            <div className="image-placeholder">
              {suite.name}
            </div>
          )}
        </div>
      </div>

      <div className="detail-groups">
        {detailGroups.map(([title, items]) => (
          <div className="detail-group" key={title}>
            <h4>{title}</h4>

            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <a
        className="btn btn-primary"
        href={messengerLink(
          `Hello! I would like to inquire about ${suite.name}.`
        )}
        target="_blank"
        rel="noreferrer"
      >
        Inquire About This Unit
      </a>
    </section>
  );
}


function Amenities() {
  return (
    <section className="section soft-section" id="amenities">
      <SectionHeading
        eyebrow="COMFORT AND CONVENIENCE"
        title="Amenities for a better stay"
        description="Enjoy convenient essentials and entertainment during your stay."
      />

      <div className="amenity-grid">
        {amenities.map((item, index) => (
          <div className="amenity-card" key={item}>
            <span className="amenity-number">{String(index + 1).padStart(2, "0")}</span>
            <strong>{item}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}



function Gallery({ selectedId }) {
  const [activeUnit, setActiveUnit] = useState(null);
  const [activeImage, setActiveImage] = useState(null);

const unitGalleries = useMemo(
  () =>
    suites.map((suite) => ({
      ...suite,
      cover: suite.galleryCover,
      photos: getRoomPhotos(suite.imageFolder)
    })),
  []
);

  const visibleUnits = selectedId
    ? unitGalleries.filter((unit) => unit.id === selectedId)
    : unitGalleries;

  const selectedUnit = unitGalleries.find(
    (unit) => unit.id === activeUnit
  );

  return (
    <section className="section" id="gallery">
      <SectionHeading
        eyebrow="TAKE A LOOK AROUND"
        title="Our staycation gallery"
        description={
          activeUnit
            ? `Explore all the photos of ${selectedUnit?.name}.`
            : "Choose a unit to explore its rooms and interiors."
        }
      />

      {!activeUnit ? (
        <div className="gallery-grid">
          {visibleUnits.map((unit) => (
            <button
              className="gallery-item"
              key={unit.id}
              onClick={() => setActiveUnit(unit.id)}
            >
              {unit.galleryCover ? (
                <img
                  src={unit.galleryCover}
                  alt={`${unit.name} cover`}
                />
              ) : (
                <div className="empty-gallery">
                  No cover photo available
                </div>
              )}

              <span>{unit.name}</span>
            </button>
          ))}
        </div>
      ) : (
        <>
          <button
            className="gallery-back"
            onClick={() => {
              setActiveUnit(null);
              setActiveImage(null);
            }}
          >
            ← Back to all units
          </button>

          <div className="gallery-grid">
            {selectedUnit?.photos.map((src, index) => (
              <button
                className="gallery-item"
                key={`${src}-${index}`}
                onClick={() =>
                  setActiveImage({
                    src,
                    unit: selectedUnit.name
                  })
                }
              >
                <img
                  src={src}
                  alt={`${selectedUnit.name} photo ${index + 1}`}
                />
                <span>{selectedUnit.name}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {activeImage && (
        <div
          className="lightbox"
          onClick={() => setActiveImage(null)}
        >
          <button
            className="lightbox-close"
            aria-label="Close image"
            onClick={() => setActiveImage(null)}
          >
            ✕
          </button>

          <img
            src={activeImage.src}
            alt={activeImage.unit}
            onClick={(event) => event.stopPropagation()}
          />

          <span>{activeImage.unit}</span>
        </div>
      )}
    </section>
  );
}


function Availability() {
  const [unitId, setUnitId] = useState(suites[0].id);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const suite = suites.find((item) => item.id === unitId) || suites[0];

  const estimate = useMemo(() => {
    if (!checkIn || !checkOut) return null;

    const start = new Date(`${checkIn}T12:00:00`);
    const end = new Date(`${checkOut}T12:00:00`);
    const nights = Math.round((end - start) / 86400000);

    if (!Number.isFinite(nights) || nights <= 0) {
      return { error: "Check-out must be later than check-in." };
    }

    let weekdayNights = 0;
    let weekendNights = 0;
    let total = 0;

    for (let day = 0; day < nights; day++) {
      const currentDate = new Date(start);
      currentDate.setDate(start.getDate() + day);

      const dayOfWeek = currentDate.getDay();

      // Friday and Saturday are treated as weekend days.
      const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;

      if (isWeekend) {
        weekendNights++;
        total += suite.weekendPrice;
      } else {
        weekdayNights++;
        total += suite.weekdayPrice;
      }
    }

    return {
      nights,
      weekdayNights,
      weekendNights,
      total
    };
  }, [checkIn, checkOut, suite]);

  const message = `Hello! I would like to inquire about ${suite.name}.
Check-in: ${checkIn || "Not selected"}
Check-out: ${checkOut || "Not selected"}
Guests: ${guests}
Estimated total: ${estimate && !estimate.error ? money(estimate.total) : "To be calculated"}`;

  return (
    <section className="section availability-section" id="availability">
      <div className="availability-layout">
        <div>
          <span className="eyebrow">PLAN YOUR GETAWAY</span>
          <h2>Check your estimated stay cost</h2>
          <p>
            Select your preferred unit and booking dates to calculate
            your estimated room cost. The total automatically depends
            on the number of weekday and weekend nights in your stay.
            Please message us to confirm availability.
          </p>
        </div>

        <div className="booking-calculator">
          <label>
            Choose a unit
            <select
              value={unitId}
              onChange={(event) => setUnitId(event.target.value)}
            >
              {suites.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <div className="date-fields">
            <label>
              Check-in
              <input
                type="date"
                value={checkIn}
                onChange={(event) => {
                  setCheckIn(event.target.value);

                  if (checkOut && event.target.value >= checkOut) {
                    setCheckOut("");
                  }
                }}
              />
            </label>

            <label>
              Check-out
              <input
                type="date"
                min={checkIn || undefined}
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
              />
            </label>
          </div>

          <label>
            Number of guests
            <select
              value={guests}
              onChange={(event) => setGuests(Number(event.target.value))}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                <option value={number} key={number}>
                  {number} {number === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </label>

          {estimate && (
            <div className="estimate-result">
              {estimate.error ? (
                <p className="error-text">{estimate.error}</p>
              ) : (
                <>
                  <span>
                    Estimated cost for {estimate.nights}{" "}
                    {estimate.nights === 1 ? "night" : "nights"}
                  </span>

                  <strong>{money(estimate.total)}</strong>

                  <div className="estimate-breakdown">
                    <div>
                      <span>Weekday nights</span>
                      <strong>{estimate.weekdayNights}</strong>
                    </div>

                    <div>
                      <span>Weekend nights</span>
                      <strong>{estimate.weekendNights}</strong>
                    </div>
                  </div>

                  <small>
                    This is an estimated room total. Final pricing and
                    availability must be confirmed with the property.
                  </small>
                </>
              )}
            </div>
          )}

          <a
            className="btn btn-primary full-btn"
            href={messengerLink(message)}
            target="_blank"
            rel="noreferrer"
          >
            Confirm Dates Through Messenger
          </a>
        </div>
      </div>
    </section>
  );
}


function Packages() {
  return (
    <section className="section soft-section" id="packages">
      <SectionHeading
        eyebrow="MAKE IT SPECIAL"
        title="Surprise and celebration packages"
        description="Add a little extra to your stay with our room decoration packages."
      />

      <div className="package-grid">
        {packages.map((item) => (
          <article className="package-card" key={item.name}>
            <span className="eyebrow">SPECIAL ADD-ON</span>
            <h3>{item.name}</h3>
            <strong className="package-price">{money(item.price)}</strong>
            <p>{item.description}</p>
            <a
              className="text-link"
              href={messengerLink(`Hello! I would like to ask about the ${item.name}.`)}
              target="_blank"
              rel="noreferrer"
            >
              Ask about this package →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Facilities() {
  return (
    <section className="section" id="facilities">
      <SectionHeading
        eyebrow="MORE TO ENJOY"
        title="Condominium facilities"
        description="The following facilities are subject to condominium schedules, fees, and house rules."
      />

      <div className="facility-highlight">
        <h3>Swimming Pools</h3>
        <p>
          Indoor and outdoor pools · {sharedFacilities.pool.hours} · {sharedFacilities.pool.access}
        </p>
        <div className="facility-fees">
          <div>
            <span>Regular days</span>
            <strong>{money(sharedFacilities.pool.regularFee)} / head</strong>
          </div>
          <div>
            <span>Holidays</span>
            <strong>{money(sharedFacilities.pool.holidayFee)} / head</strong>
          </div>
        </div>
        <h4>Pool maintenance schedule</h4>
        <div className="schedule-grid">
          {sharedFacilities.pool.maintenance.map((item) => (
            <div key={item.day}>
              <strong>{item.day}</strong>
              <span>{item.pool}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="facility-columns">
        <div className="facility-list">
          <h3>Recreation and activities</h3>
          {sharedFacilities.recreation.map((item) => (
            <div className="price-row" key={item.name}>
              <span>{item.name}</span>
              <strong>
                {item.price === 0 ? "Free" : `${money(item.price)} ${item.unit}`}
              </strong>
              {item.price === 0 && <small>{item.unit}</small>}
            </div>
          ))}
        </div>

        <div className="facility-list">
          <h3>Parking options</h3>
          {sharedFacilities.parking.map((item) => (
            <div className="price-row" key={item.name}>
              <span>{item.name}</span>
              <strong>
                {item.price === 0 ? "Free" : `${money(item.price)} ${item.unit}`}
              </strong>
              {item.note && <small>{item.note}</small>}
            </div>
          ))}
          <p className="warning-note">
            Illegal parking is subject to a ₱1,000 penalty.
          </p>
        </div>
      </div>
    </section>
  );
}

function Reserve() {
  return (
    <section className="section reserve-section" id="reserve">
      <div className="reserve-content">
        <span className="eyebrow">READY FOR YOUR GETAWAY?</span>
        <h2>Let's make your Tagaytay stay memorable.</h2>
        <p>
          Send us a message to ask about available dates, unit details, and
          reservation arrangements.
        </p>
        <a className="btn btn-light" href={messengerLink()} target="_blank" rel="noreferrer">
          Message Us on Messenger
        </a>
      </div>

      <div className="reservation-info">
        <h3>Reservation reminders</h3>
        <ul>
          <li>₱1,000 down payment is required and deductible from the total amount.</li>
          <li>Remaining balance is payable upon arrival.</li>
          <li>₱500 refundable security deposit applies.</li>
          <li>Bank transfer is available for the down payment.</li>
          <li>Same-day bookings are subject to availability.</li>
        </ul>
      </div>
    </section>
  );
}

function Location() {
  const address =
    "SMDC Wind Residences, Nasugbu Highway, Maharlika West, Tagaytay City, Cavite";

  return (
    <section className="section location-section" id="location">
      <div>
        <span className="eyebrow">FIND US IN TAGAYTAY</span>
        <h2>A relaxing escape in the city.</h2>
        <p>{address}</p>
        <a
          className="btn btn-primary"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noreferrer"
        >
          View on Google Maps
        </a>
      </div>

      <div className="nearby-card">
        <h3>Nearby places</h3>
        <ul>
          {nearbyPlaces.map((place) => <li key={place}>{place}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="section soft-section" id="reviews">
      <SectionHeading
        eyebrow="GUEST EXPERIENCES"
        title="What our guests say"
        description="A few kind words from guests who stayed with us."
      />

      <div className="review-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <span className="review-stars">★★★★★</span>
            <p>“{review.message}”</p>
            <strong>{review.name}</strong>
            <small>{review.unit}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="section faq-section" id="faq">
      <SectionHeading
        eyebrow="NEED TO KNOW"
        title="Frequently asked questions"
        description="Here are some helpful details before booking your stay."
      />

      <div className="faq-list">
        {faqs.map((faq) => (
          <details className="faq-item" key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-brand">DimpzDhel Staycation</a>
      <p>Staycation at SMDC Wind Residences, Tagaytay City.</p>
      <a href={messengerLink()} target="_blank" rel="noreferrer">
        Message us on Messenger
      </a>
      <small>© {new Date().getFullYear()} DimpzDhel Staycation. All rights reserved.</small>
    </footer>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState(suites[0].id);

  const handleSelectUnit = (id) => {
    setSelectedId(id);
    document.getElementById("unit-details")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Suites onSelect={handleSelectUnit} />
        <UnitDetails selectedId={selectedId} setSelectedId={setSelectedId} />
        <Amenities />
        <Gallery />
        <Availability />
        <Facilities />
        <Packages />
        <Reserve />
        <Location />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
