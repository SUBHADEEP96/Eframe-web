import type { Metadata } from 'next';
import { EframeTemplateShell } from '@/components/eframe/layout/eframe-template-shell';
export const metadata: Metadata = { title: 'Eframe creative agency portfolio homepage template', description: 'Modern Eframe Infomedia homepage template for creative agency portfolio.', openGraph: { title: 'Eframe creative agency portfolio homepage template', description: 'Modern Eframe Infomedia homepage concept with enterprise mega menu and hero carousel.' } };
export default function Page(){ return <EframeTemplateShell templateKey="creative-agency-portfolio" /> }
