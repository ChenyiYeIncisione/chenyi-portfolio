import Link from 'next/link';
import { notFound } from 'next/navigation';
import { exhibitions } from '../data';
import styles from '../exhibitions.module.css';
export function generateStaticParams(){return exhibitions.map(e=>({slug:e.slug}));}
export default async function ExhibitionPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const e=exhibitions.find(item=>item.slug===slug); if(!e) notFound();
 return <main className={styles.section}><Link href="/exhibitions">← Back to exhibitions</Link><p className={styles.meta}>{e.meta}</p><h1 className={styles.title}>{e.title}</h1><p className={styles.description}>{e.description}</p><div className={styles.photos}>{e.images.map((file,i)=><a key={file} href={'/images/'+file} target="_blank" rel="noreferrer" aria-label={'Open photograph '+(i+1)}><img src={'/images/'+file} alt={e.title+' — photograph '+(i+1)} loading={i===0?'eager':'lazy'}/></a>)}</div></main>;
}
