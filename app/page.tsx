"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Bookmark, ChevronDown, Compass, Flame, Menu, Play, Search, Sparkles, X } from "lucide-react";

type Entry = {
  id: number;
  title: string;
  jp: string;
  type: "Anime" | "Manga";
  genre: string;
  year: string;
  rating: string;
  status: string;
  image: string;
  accent: string;
};

const entries: Entry[] = [
  { id: 1, title: "The Apothecary Diaries", jp: "薬屋のひとりごと", type: "Anime", genre: "Mystery", year: "2025", rating: "9.2", status: "Season 2", image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=900&q=85", accent: "#b6a17e" },
  { id: 2, title: "Blue Lock", jp: "ブルーロック", type: "Anime", genre: "Sports", year: "2024", rating: "8.8", status: "Ongoing", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&q=85", accent: "#537a9d" },
  { id: 3, title: "孤独のグルメ", jp: "Solitary Gourmet", type: "Manga", genre: "Slice of Life", year: "2025", rating: "9.0", status: "New chapter", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&q=85", accent: "#9a775b" },
  { id: 4, title: "Dandadan", jp: "ダンダダン", type: "Anime", genre: "Supernatural", year: "2024", rating: "9.1", status: "Complete", image: "https://images.unsplash.com/photo-1614583225154-5fc比", accent: "#a36a62" },
  { id: 5, title: "Vagabond", jp: "バガボンド", type: "Manga", genre: "Action", year: "2024", rating: "9.8", status: "Masterpiece", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900&q=85", accent: "#9a8c72" },
  { id: 6, title: "Frieren: Beyond Journey’s End", jp: "葬送のフリーレン", type: "Anime", genre: "Fantasy", year: "2024", rating: "9.7", status: "Season 1", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85", accent: "#829b87" },
  { id: 7, title: "Chainsaw Man", jp: "チェンソーマン", type: "Manga", genre: "Action", year: "2025", rating: "9.3", status: "New chapter", image: "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=900&q=85", accent: "#a15c4e" },
  { id: 8, title: "Solo Leveling", jp: "俺だけレベルアップな件", type: "Anime", genre: "Action", year: "2025", rating: "9.0", status: "Season 2", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85", accent: "#756b91" }
];

const filters = ["All", "Anime", "Manga"] as const;

export default function Home() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const visible = useMemo(() => entries.filter((entry) => {
    const matchesType = filter === "All" || entry.type === filter;
    const text = (entry.title + " " + entry.jp + " " + entry.genre).toLowerCase();
    return matchesType && text.includes(query.toLowerCase());
  }), [filter, query]);

  function toggleSaved(id: number) {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return (
    <main>
      <div className="topline"><span>物語は、ここから。</span><span>STORIES BEGIN HERE — AKIRA</span><span>EST. 2026</span></div>
      <header className="nav-wrap">
        <a className="brand" href="#" aria-label="AKIRA home"><span className="brand-mark">ア</span><span>AKIRA<small>アニメ · マンガ</small></span></a>
        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a className="active" href="#discover">Discover</a><a href="#anime">Anime</a><a href="#manga">Manga</a><a href="#genres">Genres</a>
        </nav>
        <div className="nav-actions">
          <label className="searchbox"><Search size={16}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search titles..." aria-label="Search titles"/></label>
          <button className="login-btn" type="button">Sign in <ArrowRight size={15}/></button>
          <button className="menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero" id="discover">
        <div className="hero-image" />
        <div className="hero-grain" />
        <div className="hero-content">
          <div className="eyebrow"><span className="red-dot"/> THE WORLD OF JAPANESE STORIES <span className="jp-line">日本の物語</span></div>
          <h1>Find your<br/><em>next world.</em></h1>
          <p>From unforgettable anime to stories told one page at a time. Your next obsession starts here.</p>
          <div className="hero-cta"><a href="#catalog" className="primary-btn"><Play size={15} fill="currentColor"/> Explore library</a><a href="#about" className="text-link">Our story <ArrowRight size={15}/></a></div>
          <div className="hero-meta"><span>01 / 04</span><span className="meta-rule"/><span>CURATED CULTURE · ENDLESS STORIES</span></div>
        </div>
        <div className="hero-side-note">静けさの中に、物語がある。</div>
      </section>

      <section className="intro-strip" id="about">
        <div><span className="section-kicker">01 — WELCOME TO AKIRA</span><h2>Not just a library.<br/><em>A feeling.</em></h2></div>
        <p>A considered space for the worlds you love. Explore new releases, revisit timeless classics, and keep every story close.</p>
        <div className="vertical-jp">アニメとマンガの世界へ</div>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="section-head">
          <div><span className="section-kicker">02 — THE COLLECTION</span><h2>Explore the <em>library.</em></h2></div>
          <a href="#catalog" className="view-all">VIEW ALL <ArrowRight size={15}/></a>
        </div>
        <div className="catalog-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Filter collection">
            {filters.map((item) => <button key={item} className={filter === item ? "filter-tab selected" : "filter-tab"} onClick={() => setFilter(item)} role="tab" aria-selected={filter === item}>{item}</button>)}
          </div>
          <span className="result-count">{visible.length.toString().padStart(2, "0")} TITLES FOUND</span>
        </div>
        <div className="catalog-grid">
          {visible.map((entry, index) => <article className="title-card" key={entry.id}>
            <div className="poster" style={{ backgroundImage: `linear-gradient(180deg, transparent 48%, rgba(10,10,9,.84)), url("${entry.image}")`, backgroundColor: entry.accent }}>
              <span className="poster-index">{String(index + 1).padStart(2, "0")}</span><span className="type-tag">{entry.type}</span>
              <button className={saved.includes(entry.id) ? "save-btn saved" : "save-btn"} onClick={() => toggleSaved(entry.id)} aria-label={saved.includes(entry.id) ? "Remove bookmark" : "Save title"}><Bookmark size={16} fill={saved.includes(entry.id) ? "currentColor" : "none"}/></button>
              <div className="poster-bottom"><span>{entry.status}</span><span>★ {entry.rating}</span></div>
            </div>
            <div className="card-info"><div><h3>{entry.title}</h3><p>{entry.jp}</p></div><span className="card-year">{entry.year}</span></div>
            <div className="card-genre">{entry.genre.toUpperCase()}</div>
          </article>)}
        </div>
        {visible.length === 0 && <div className="empty-state">No titles found. Try another search.</div>}
      </section>

      <section className="feature-band" id="genres">
        <div className="feature-copy"><span className="section-kicker">03 — YOUR NEXT CHAPTER</span><h2>One universe.<br/><em>Many stories.</em></h2><p>From quiet everyday moments to worlds on the edge of imagination — there is always something worth discovering.</p><a href="#catalog" className="text-link">Browse by genre <ArrowRight size={15}/></a></div>
        <div className="genre-list"><a href="#catalog"><span>01</span> Action <ArrowRight/></a><a href="#catalog"><span>02</span> Fantasy <ArrowRight/></a><a href="#catalog"><span>03</span> Romance <ArrowRight/></a><a href="#catalog"><span>04</span> Mystery <ArrowRight/></a><a href="#catalog"><span>05</span> Slice of life <ArrowRight/></a></div>
        <div className="feature-kanji">物<br/>語</div>
      </section>

      <section className="coming-section" id="anime"><div className="coming-mark"><Sparkles size={18}/></div><div><span className="section-kicker">COMING INTO FOCUS</span><h2>Your watchlist.<br/><em>Your reading shelf.</em></h2><p>Personal profiles, episode tracking, manga reading progress, and curated recommendations are part of the AKIRA roadmap.</p></div><div className="coming-note"><Flame size={17}/> MADE FOR THE FANS<br/><small>Built with care, one chapter at a time.</small></div></section>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">ア</span><span>AKIRA<small>アニメ · マンガ</small></span></a><span>© 2026 AKIRA. MADE FOR STORY LOVERS.</span><span>物語は続く。</span></footer>
    </main>
  );
}