import React, { useState } from "react";
import "./App.css";

const characters = [
  {
    name: "Darinda Jain",
    alias: "THE PREDATOR",
    number: "BF-001",
    description: `Darinda Jain began his journey as the lead actor in Love and War. His career took an unexpected turn when he discovered that his lead actress, Bubbles Kalra (Gee2), was involved in the Bhiwani Files.

Fearing that the release of Bhiwani Files would affect Love and War, Darinda attempted everything in his power to prevent its release. His actions set off a chain of events that would ultimately lead to the death of Hrethic Tanwar, the protagonist of Bhiwani Files.

Following the events, Darinda eventually joined forces with his elder brother, El Bencho, forming an alliance that would further complicate the Bhiwani Files universe.

However, his fate took another dark turn when he became infected with a dangerous disease known as "Darandagi."

The disease has left him in a continuous and desperate state of survival, requiring a hole to sustain his existence. The true nature of this condition remains one of the most disturbing mysteries in the Bhiwani Files archives.`,
    image: "/darinda.jpeg",
  },
  {
    name: "IPS Machli",
    alias: "THE NARCOTICS ENFORCER",
    number: "BF-002",
    description: `Before becoming an IPS officer, Machli was just a fish living peacefully in the sea. His life changed forever when an unidentified individual threw a joint into the water. Machli consumed it, triggering an unprecedented transformation that sent him into a state of absolute madness.

Unable to find peace underwater and increasingly fascinated by narcotics, Machli eventually emerged onto land. There, he discovered that the only way to remain as close to narcotics as possible—while maintaining the appearance of law and order—was to become an IPS officer himself.

He rose through the ranks, becoming a force feared by criminals and suspected by virtually everyone.

His most infamous act remains the killing of Hrethic Tanwar, the protagonist of the Bhiwani Files, an event that changed the course of the entire universe forever.`,
    image: "/machli.jpeg",
  },
  {
    name: "Gee2 (Bubbles Kalra)",
    alias: "THE FALLEN STAR",
    number: "BF-003",
    description: `Before reaching Bollywood, Gee2 lived a life far removed from the glamour he now desperately protects. His past as a sex worker involved numerous clients and relationships that he carefully buried as his fame grew.

Among the secrets he concealed was his relationship with his husband, Kutti, along with the identities and memories of those from his former life.

But the past has a way of resurfacing. As old secrets begin threatening his Bollywood career, Gee2 finds himself in a state of desperation.

With nowhere else to turn, he approaches Darinda Jain, pleading with him to save his career. He promises to do absolutely anything Darinda demands.

Darinda, being Darinda, sees an opportunity.

What began as a desperate plea for help soon becomes a deeply humiliating encounter that Gee2 will never be able to erase from his memory.

The Bhiwani Files classify this incident as the beginning of Gee2's downfall.`,
    image: "/gee2.jpeg",
  },
  {
    name: "Raand Bahadur Shastri",
    alias: "THE DOUBLE AGENT",
    number: "BF-004",
    description: `A refugee from Nepal, Raand Bahadur arrived in India with little more than determination and an uncertain future.

He began working as a Bahadur, serving police inspectors. His extraordinary abilities in cleaning, sweeping, and maintaining the premises quickly caught the attention of senior officers, who were so impressed that they decided to hire him permanently.

Bahadur eventually came under the supervision of IPS Machli. However, what initially appeared to be a promising career in law enforcement soon revealed a darker side. Bahadur himself turned out to be a corrupt inspector.

For a time, Bahadur remained loyal to Machli, reporting developments and assisting him in his operations.

However, loyalty in the Bhiwani Files universe has a price.

When Darinda Jain approached Bahadur with a lucrative offer, Bahadur made his decision. He abandoned IPS Machli and betrayed his former superior, switching sides in exchange for money.

His betrayal would prove to be one of the earliest cracks in Machli's empire.

The archives classify Raand Bahadur Shastri as an unreliable operative whose loyalty is determined entirely by the highest bidder.`,
    image: "/Bahadur.jpeg",
  },
  {
    name: "Hrethic Tanwar",
    alias: "THE PRINCE OF BHIWANI",
    number: "BF-005",
    description: `Hrethic Tanwar was the beloved Prince of Bhiwani and brother to El Bencho and El Betichod. Known for his love of aalu and his relatively peaceful existence, Hrethic was initially minding his own business, unaware of the storm that was about to engulf his life.

Everything changed when news of the Bhiwani Files release reached him. Terrified by the implications of the files becoming public, Hrethic found himself caught in a conspiracy far beyond his understanding.

Akshay approached him with what he called "The Plan." Manipulated into believing that this was his only way out, Hrethic followed Akshay's instructions, unknowingly walking into a situation that would seal his fate.

The plan ended in tragedy.

IPS Machli shot Hrethic Tanwar, killing the Prince of Bhiwani and igniting a conflict that would forever change the region.

His death sent shockwaves through the Bhiwani Files universe. His brothers, El Bencho and El Betichod, were consumed by rage and vowed vengeance against those responsible.

Hrethic's death was not merely a murder. It was the event that marked the beginning of the Bhiwani War.

The archives remember him as a prince who wanted nothing more than peace, a plate of aalu, and a life away from the chaos—but whose fate became the foundation of an entire war.`,
    image: "/hrethic.jpeg",
  },
  {
    name: "El Betichod",
    alias: "THE PRIDE OF BHIWANI",
    number: "BF-006",
    description: `El Betichod, the eldest member of the Tanwar dynasty, was once the undisputed ruler of Bhiwani. In his prime, his influence extended across the region, and his name commanded fear and respect.

Before his retirement, El Betichod built a criminal empire around the infamous Aalu Cartel, distributing counterfeit aalus across Bhiwani. At the height of his power, his operations were so vast that he was frequently compared to Pablo Escobar.

Eventually, El Betichod decided to step away from the throne and transfer his powers to his younger brother, El Bencho, leaving behind an empire that would continue under the next generation.

But retirement was never meant to last forever.

When Hrethic Tanwar, his younger brother and the Prince of Bhiwani, was murdered by IPS Machli, El Betichod was consumed by rage.

The death of Hrethic forced the legendary cartel kingpin out of retirement. The Pride of Bhiwani returned—not for money, territory, or power, but for vengeance.

The Bhiwani Files mark his return as one of the most dangerous turning points in the history of the Tanwar dynasty.

The old king had returned. And Bhiwani would never be the same.`,
    image: "/betichod.jpeg",
  },
  {
    name: "El Bencho",
    alias: "THE MOST FEARED MAN IN BHIWANI",
    number: "BF-006",
    description: `El Bencho is widely regarded as the most feared individual in Bhiwani. Following the transfer of power from the older generation, he now commands the region's Aalu Cartels and controls an empire built on fear, influence, and loyalty.

The murder of his younger brother, Hrethic Tanwar, changed him forever. Consumed by rage, El Bencho became determined to hunt down IPS Machli and make him pay for what he had done.

During this period, Darinda Jain approached him with a plan. After hearing Darinda's proposal, El Bencho reportedly responded with the words that would become legendary throughout Bhiwani:

"Har cheez mazak nahi hoti."

He rejected Darinda's approach and decided to pursue revenge on his own terms. No alliances. No compromises. No distractions.

His sole objective is to reach IPS Machli.

The death of Hrethic transformed El Bencho from a powerful cartel leader into something far more dangerous—a man with nothing left to lose.

The Bhiwani Files classify him as an active threat. His motive is simple. His methods are unpredictable.

REVENGE.`,
    image: "/Bencho.jpeg",
  },
  {
    name: "Dr. Guddu",
    alias: "THE IMMORTAL EPIDEMIOLOGIST",
    number: "BF-008",
    description: `Dr. Guddu was born in 234 BC. She has lived through centuries of human history, witnessed the rise and fall of empires, and survived virtually every major pandemic known to mankind.

The only time she ever abuses is when she has to write down her date of birth, i.e. 234 "BC".

Over the centuries, Dr. Guddu has witnessed the Plague of Justinian, the Black Death, multiple cholera outbreaks, the Spanish Flu, smallpox epidemics, and even COVID-19. She has seen humanity panic, recover, and repeat the same mistakes more times than she can remember.

But her greatest discovery may still lie ahead.

Dr. Guddu is believed to possess a potential cure for Darindagi—a mysterious and highly contagious condition threatening the Bhiwani Files universe.

The question remains: will she use her knowledge to save humanity, or will she unleash another outbreak upon an already chaotic world?

Her intentions remain unknown.

The archives have classified her as a potential saviour—and a potential threat.

Whether she cures Darindagi or spreads it further...

WE WILL FIND OUT.`,
    image: "/guddudr.jpeg",
  },
  {
  name: "Srikar Andhera",
  alias: "THE CELL ROMANTIC",
  number: "BF-009",
  description: `Srikar Andhera was discovered by Darinda Jain inside his jail cell after three days.

What began as an unfortunate imprisonment soon took an unexpected turn. During his time in the darkness, Srikar developed romantic feelings for Darinda Jain, forming an attachment that would ultimately change the course of both their lives.

When Darinda planned his escape, Srikar became an accomplice, helping him break free from captivity.

But Srikar's affection was tragically misplaced. Darinda Jain, being Darinda, took advantage of his feelings and penetrated his hole.

The archives classify Srikar Andhera as a highly vulnerable individual whose devotion to the Predator ultimately became his greatest weakness.`,
  image: "/srikar.jpeg",
},
  {
    number: "BF-010",
    name: "Chuday",
    alias: "THE FAMILY MAN",
    image: "/chuday.jpeg",
    description: `Chuday grew up on the streets of Bhiwani and was once a close friend of Hrethic Tanwar.

Known for his innocence and simple nature, Chuday found himself repeatedly harassed by the Tanwar brothers. His vulnerability eventually made him one of the victims of the infamous unreleased files — a chapter of Bhiwani's history that remains sealed to this day.

Unlike the other subjects in the archive, Chuday has no ambitions of power, revenge, or empire.

His life's mission is far simpler.

He dreams of extending his family, becoming a part of every family gathering, and attending every single event within his ever-expanding extended family.

Birthdays. Weddings. Engagements. Mundan ceremonies. Anniversaries. 

If there is an event involving a relative — Chuday intends to be there.

His innocence remains intact. His invitation list remains unlimited.

And his family continues to grow.

The archives have classified him as a harmless individual with an unusually aggressive commitment to family expansion.
`
  },
  {
    number: "BF-011",
    name: "Chappi Raand",
    alias: "THE OUTLAW",
    image: "/chappi.jpeg",
    description: `Chappi grew up in Sikanderpur, where he built a reputation as one of the most feared names in the local sex-work industry.

Once a fierce rival to Gee2 (Bubbles Kalra), Chappi was locked in an intense battle for survival, reputation, and clientele. However, Gee2 eventually betrayed him, abandoning their rivalry and escaping into Bollywood — leaving Chappi behind to continue surviving on the streets.

While Gee2 rose to stardom, Chappi remained trapped in the life he had always known.

Despite his circumstances, Chappi has found an unlikely protector in El Bencho Tanwar. The two share a peculiar bond, and Chappi is frequently seen dancing for the Prince of Bhiwani during private gatherings and celebrations.

But he has attracted attention from another powerful figure.

Darinda Jain has reportedly developed an interest in Chappi, placing him at the centre of a potentially dangerous triangle involving Bhiwani's most powerful men.

His past remains painful. His rivalry remains unresolved. His loyalty remains questionable.

And his future?

Still dancing in the shadows of Bhiwani.

THE OUTLAW OF SIKANDERPUR.`
  },
];

// Add your actual YouTube links here
const videos = [
  {
    title: "Bhiwani Files — Trailer 1",
    subtitle: "The beginning of the Bhiwani Files universe.",
    url: "https://youtube.com/shorts/CE40UViTi8M",
    thumbnail: "https://img.youtube.com/vi/CE40UViTi8M/hqdefault.jpg",
  },
  {
    title: "Bhiwani Files — Trailer 2",
    subtitle: "The story gets darker.",
    url: "https://youtube.com/shorts/8CqAKyTMDVs",
    thumbnail: "https://img.youtube.com/vi/8CqAKyTMDVs/hqdefault.jpg",
  },
  {
    title: "Bhiwani Files 1 — Part 1",
    subtitle: "The first chapter.",
    url: "https://youtube.com/shorts/qrk-O5tuBkg",
    thumbnail: "https://img.youtube.com/vi/qrk-O5tuBkg/hqdefault.jpg",
  },
  {
    title: "Bhiwani Files 1 — Part 2",
    subtitle: "The investigation continues.",
    url: "https://youtube.com/shorts/7Z-dA1ktKuE",
    thumbnail: "https://img.youtube.com/vi/7Z-dA1ktKuE/hqdefault.jpg",
  },
  {
    title: "Bhiwani Files 1 — Part 3",
    subtitle: "The final chapter of the first saga.",
    url: "https://youtube.com/shorts/Axve4TJLlX0",
    thumbnail: "https://img.youtube.com/vi/Axve4TJLlX0/hqdefault.jpg",
  },
  {
    title: "Bhiwani Files 2 — Part 1",
    subtitle: "A new chapter begins.",
    url: "https://youtube.com/shorts/dY-w5AKv-so",
    thumbnail: "https://img.youtube.com/vi/dY-w5AKv-so/hqdefault.jpg",
  },
  {
    title: "Bhiwani Files 2 — Part 2",
    subtitle: "The chaos continues.",
    url: "https://youtube.com/shorts/p0bfV9PmBtk",
    thumbnail: "https://img.youtube.com/vi/p0bfV9PmBtk/hqdefault.jpg",
  },
  {
    title: "Bubbles Kalra — Character File",
    subtitle: "The rise and fall of Gee2.",
    url: "https://youtube.com/shorts/qJNLB0UHHp4",
    thumbnail: "https://img.youtube.com/vi/qJNLB0UHHp4/hqdefault.jpg",
  },
  {
    title: "Darinda Jain — Part 1",
    subtitle: "The story of the Predator.",
    url: "https://youtube.com/shorts/fROOYaqc10M",
    thumbnail: "https://img.youtube.com/vi/fROOYaqc10M/hqdefault.jpg",
  },
  {
    title: "Darinda Jain — Part 2",
    subtitle: "The saga continues.",
    url: "https://youtube.com/shorts/ijzd7t9rVGs",
    thumbnail: "https://img.youtube.com/vi/ijzd7t9rVGs/hqdefault.jpg",
  },
  {
    title: "Darinda Jain — Part 3",
    subtitle: "The final chapter.",
    url: "https://youtube.com/shorts/LipIvg_FfsY",
    thumbnail: "https://img.youtube.com/vi/LipIvg_FfsY/hqdefault.jpg",
  },
];

export default function App() {
  const [activeCharacter, setActiveCharacter] = useState(null);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  const openProfile = (character) => {
    setActiveCharacter(character);
    setMenuOpen(false);
  };

  return (
    <div className="site">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="brand" onClick={() => setActiveCharacter(null)}>
          <span className="brand-mark">BF</span>
          <span>
            <strong>BHIWANI FILES</strong>
            <small>CLASSIFIED ARCHIVES</small>
          </span>
        </a>

        <div className="nav-right">
          <a href="#production">PRODUCTION</a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            <span className="menu-icon">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </nav>

      {/* MENU OVERLAY */}
      {menuOpen && (
        <div className="menu-overlay">
          <div className="menu-header">
            <span>CHARACTER ARCHIVE</span>
            <span>11 FILES</span>
          </div>

          <input
            className="search-input"
            placeholder="Search classified files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="character-menu-list">
            {filteredCharacters.map((character, index) => (
              <button
                key={character.number}
                className="menu-character"
                onClick={() => openProfile(character)}
              >
                <span className="character-index">
                  {character.number}
                </span>
                <span className="character-name">
                  {character.name}
                </span>
                <span className="arrow">↗</span>
              </button>
            ))}
          </div>

          <div className="menu-footer">
            <span>BIHWANI FILES DATABASE</span>
            <span>ACCESS LEVEL: UNRESTRICTED</span>
          </div>
        </div>
      )}

      {/* HERO */}
      {!activeCharacter && (
        <>
          <section className="hero">
            <div className="hero-background" />

            <div className="hero-content">
              <div className="eyebrow">
                <span className="red-dot" />
                AN UNOFFICIAL ARCHIVE
              </div>

              <h1>
                <span className="hero-title-white">BHIWANI</span>
                <span>FILES.</span>
              </h1>

              <p className="hero-description">
                Every legend has a story.
                <br />
                Every story has a file.
                <br />
                <span>Some should never have been opened.</span>
              </p>

              <button
                className="primary-button"
                onClick={() => setMenuOpen(true)}
              >
                EXPLORE BHIWANI FILES
                <span>↗</span>
              </button>

              <div className="hero-bottom">
                <span>EST. UNKNOWN</span>
                <span>BHIVANI, HARYANA</span>
                <span>11 CLASSIFIED SUBJECTS</span>
              </div>
            </div>

            <div className="hero-stamp">
              <span>BF</span>
              <small>ARCHIVE</small>
              <small>NO. 001–011</small>
            </div>
          </section>

          {/* ARCHIVE PREVIEW */}
          <section className="archive-section">
            <div className="section-heading">
              <div>
                <span className="section-label">01 / THE ARCHIVE</span>
                <h2>PERSONS OF INTEREST</h2>
              </div>

              <button
                className="text-button"
                onClick={() => setMenuOpen(true)}
              >
                VIEW ALL FILES ↗
              </button>
            </div>

            <div className="character-marquee">
              <div className="character-track">
                {[...characters, ...characters].map((character, index) => (
                  <button
                    className="marquee-character"
                    key={`${character.number}-${index}`}
                    onClick={() => openProfile(character)}
                  >
                    <div className="marquee-character-image">
                      {character.image ? (
                        <img src={character.image} alt={character.name} />
                      ) : (
                        <div className="card-placeholder"><span>BF</span></div>
                      )}
                      <span className="marquee-file-number">{character.number}</span>
                      <span className="marquee-arrow">↗</span>
                    </div>
                    <div className="marquee-character-info">
                      <span>{character.alias}</span>
                      <h3>{character.name}</h3>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* PRODUCTION HOUSE */}
          <section className="production-section" id="production">
            <div className="production-header">
              <span className="section-label">02 / MEDIA ARCHIVE</span>

              <h2>
                BHIWANI FILES
                <br />
                <span>PRODUCTION HOUSE</span>
              </h2>

              <p>
                Documenting the stories.
                <br />
                Producing the chaos.
              </p>
            </div>

            <div className="video-grid">
              {videos.map((video, index) => (
                <a
                  key={index}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-card"
                >
                  <div className="video-thumbnail">
                    {video.thumbnail ? (
                      <img src={video.thumbnail} alt={video.title} />
                    ) : (
                      <div className="thumbnail-placeholder">
                        <span>BF</span>
                      </div>
                    )}

                    <div className="play-button">▶</div>
                    <span className="video-number">
                      FILM 0{index + 1}
                    </span>
                  </div>

                  <div className="video-info">
                    <h3>{video.title}</h3>
                    <p>{video.subtitle}</p>
                    <span className="watch-link">
                      WATCH ON YOUTUBE ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* FOOTER */}
          <footer>
            <div className="footer-brand">BHIWANI FILES.</div>
            <div className="footer-right">
              <span>AN UNOFFICIAL UNIVERSE</span>
              <span>© BHIWANI FILES</span>
            </div>
          </footer>
        </>
      )}

      {/* CHARACTER PROFILE */}
      {activeCharacter && (
  <section className="profile-page">
            <button
              className="back-button"
              onClick={() => setActiveCharacter(null)}
            >
              ← BACK TO ARCHIVE
            </button>

            <div className="profile-layout">
              <div className="profile-image">
                {activeCharacter.image ? (
                  <img
                    src={activeCharacter.image}
                    alt={activeCharacter.name}
                  />
                ) : (
                  <div className="profile-placeholder">
                    <span>BF</span>
                    <p>IMAGE CLASSIFIED</p>
                  </div>
                )}

                <div className="image-overlay">
                  {activeCharacter.number}
                </div>
              </div>

              <div className="profile-details">
                <span className="section-label">
                  SUBJECT DOSSIER / {activeCharacter.number}
                </span>

                <h1>{activeCharacter.name}</h1>

                <div className="profile-alias">
                  {activeCharacter.alias}
                </div>

                <div className="classified-line">
                  <span>STATUS</span>
                  <span
                    className={activeCharacter.name === "Hrethic Tanwar" ? "dead-status" : ""}
                  >
                    ● {activeCharacter.name === "Hrethic Tanwar" ? "DEAD" : "ALIVE"}
                  </span>
                </div>

                <div className="profile-description">
                  <h3>SUBJECT OVERVIEW</h3>
                  <p>{activeCharacter.description}</p>
                </div>

                <div className="profile-meta">
                  <div>
                    <small>FILE ID</small>
                    <strong>{activeCharacter.number}</strong>
                  </div>
                  <div>
                    <small>DATABASE</small>
                    <strong>BHIWANI ARCHIVES</strong>
                  </div>
                  <div>
                    <small>CLASSIFICATION</small>
                    <strong>CONFIDENTIAL</strong>
                  </div>
                </div>

                <button
                  className="primary-button"
                  onClick={() => {
                    setActiveCharacter(null);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  RETURN TO ARCHIVE ↗
                </button>
              </div>
            </div>
          </section>
        
      )}
    </div>
  );
}

function CharacterCard({ character, onClick }) {
  return (
    <button className="character-card" onClick={onClick}>
      <div className="card-image">
        {character.image ? (
          <img src={character.image} alt={character.name} />
        ) : (
          <div className="card-placeholder">
            <span>BF</span>
          </div>
        )}

        <span className="card-number">{character.number}</span>
        <span className="card-arrow">↗</span>
      </div>

      <div className="card-content">
        <span className="card-alias">{character.alias}</span>
        <h3>{character.name}</h3>
      </div>
    </button>
  );
}