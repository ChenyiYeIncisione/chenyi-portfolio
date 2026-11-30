"use client";
import Link from 'next/link';
import { useRef } from 'react';
import { exhibitions } from './exhibitions/data';
import styles from './exhibitions/exhibitions.module.css';
export default function ExhibitionsCarousel() {
  const track = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length < 2) return;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    el.scrollTo({left: (Math.round(el.scrollLeft / step) + direction) * step, behavior:'smooth'});
  }
  return <section id="exhibitions" className={styles.section}>
    <span className={styles.meta}>03 / EXHIBITIONS &amp; LIVE DEMONSTRATIONS</span>
    <div className={styles.heading}><h2>Exhibitions</h2><div className={styles.actions}><Link href="/exhibitions">View all ↗</Link><button type="button" aria-label="Previous exhibition" onClick={()=>move(-1)}>←</button><button type="button" aria-label="Next exhibition" onClick={()=>move(1)}>→</button></div></div>
    <div className={styles.track} ref={track}>{exhibitions.map(e=><Link className={styles.card} key={e.slug} href={'/exhibitions/'+e.slug}><div className={styles.image}><img src={'/images/'+e.images[0]} alt={e.title} loading="lazy" /></div><span className={styles.meta}>{e.meta}</span><h3>{e.title} ↗</h3></Link>)}</div>
  </section>;
}
