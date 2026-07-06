import type { Metadata } from 'next';
import { EframeTemplateShell } from '@/components/eframe/layout/eframe-template-shell';
export const metadata: Metadata = { title: 'Eframe immersive tech studio homepage template', description: 'Modern Eframe Infomedia homepage template for immersive tech studio.', openGraph: { title: 'Eframe immersive tech studio homepage template', description: 'Modern Eframe Infomedia homepage concept with enterprise mega menu and hero carousel.' } };
export default function Page(){ return <EframeTemplateShell templateKey="immersive-tech-studio" /> }
