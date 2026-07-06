import type { Metadata } from 'next';
import { EframeTemplateShell } from '@/components/eframe/layout/eframe-template-shell';
export const metadata: Metadata = { title: 'Eframe digital transformation partner homepage template', description: 'Modern Eframe Infomedia homepage template for digital transformation partner.', openGraph: { title: 'Eframe digital transformation partner homepage template', description: 'Modern Eframe Infomedia homepage concept with enterprise mega menu and hero carousel.' } };
export default function Page(){ return <EframeTemplateShell templateKey="digital-transformation-partner" /> }
