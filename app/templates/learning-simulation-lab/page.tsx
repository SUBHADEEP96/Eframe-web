import type { Metadata } from 'next';
import { EframeTemplateShell } from '@/components/eframe/layout/eframe-template-shell';
export const metadata: Metadata = { title: 'Eframe learning simulation lab homepage template', description: 'Modern Eframe Infomedia homepage template for learning simulation lab.', openGraph: { title: 'Eframe learning simulation lab homepage template', description: 'Modern Eframe Infomedia homepage concept with enterprise mega menu and hero carousel.' } };
export default function Page(){ return <EframeTemplateShell templateKey="learning-simulation-lab" /> }
