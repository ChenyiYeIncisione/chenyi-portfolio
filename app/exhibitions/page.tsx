import Link from 'next/link';
import { exhibitions } from './data';
import styles from './exhibitions.module.css';
export default function ExhibitionsPage(){return <main className={styles.section}><Link href="/">← Home</Link><h1 className={styles.title}>Exhibitions</h1><div className={styles.grid}>{exhibitions.map(e=><Link key={e.slug} href={'/exhibitions/'+e.slug} className={styles.card}><div className={styles.image}><img src={'/images/'+e.images[0]} alt={e.title}/></div><span className={styles.meta}>{e.meta}</span><h3>{e.title} ↗</h3></Link>)}</div></main>}
