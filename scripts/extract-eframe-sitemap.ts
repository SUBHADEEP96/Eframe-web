import { writeFile, mkdir } from 'node:fs/promises';
const ORIGIN='https://www.eframe.in/';
async function fetchText(url:string){ const r=await fetch(url,{method:'GET'}); if(!r.ok) throw new Error(`${r.status} ${r.statusText}`); return r.text(); }
function norm(u:string){ const url=new URL(u,ORIGIN); url.hash=''; return url.toString().replace(/\/$/, url.pathname==='/'?'/':''); }
const expected=['/','/about.html','/services.html','/clientele.html','/career.html','/contact.html','/film-production.html','/creative-designs-branding.html','/virtual-reality.html','/process-digitization.html','/e-learning-solution.html','/learning-management-system.html','/2d-3d-animation-explainer-videos.html','/simulation-games.html'];
async function main(){ await mkdir('content',{recursive:true}); await mkdir('docs',{recursive:true}); let urls:string[]=[]; let mode='sitemap'; let note='';
 try{ const xml=await fetchText(ORIGIN+'sitemap.xml'); urls=[...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(m=>m[1].trim()); if(!urls.length) throw new Error('No <loc> entries found'); }
 catch(e){ mode='fallback'; note=String(e); try{ const html=await fetchText(ORIGIN); urls=[...html.matchAll(/href=["']([^"'#]+)["']/gi)].map(m=>m[1]).filter(h=>!h.startsWith('mailto:')&&!h.startsWith('tel:')); } catch(homeErr){ note += `; homepage fallback also failed: ${homeErr}`; } urls.push(...expected.map(p=>new URL(p,ORIGIN).toString())); }
 const clean=[...new Set(urls.map(norm).filter(u=>u.startsWith(ORIGIN)))].sort(); await writeFile('content/eframe-sitemap-urls.json',JSON.stringify(clean,null,2));
 await writeFile('docs/eframe-sitemap-inventory.md',`# Eframe Sitemap Inventory\n\nSource: ${ORIGIN}sitemap.xml\n\nMode: ${mode}\n\n${note?`Fetch note: ${note}\n\n`:''}Total URLs: ${clean.length}\n\n${clean.map(u=>`- ${u}`).join('\n')}\n`); }
main().catch(e=>{console.error(e); process.exit(1)});
