import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://yogeshjadhav.in'),
  title: 'Yogesh Jadhav — Senior Data Scientist | AI Solutions Architect',
  description:
    'Immersive 3D portfolio for Yogesh Jadhav, Senior Data Scientist and AI Solutions Architect specializing in predictive modeling, multi-agent AI, data engineering, autonomous orchestration, and intelligent analytics.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Yogesh Jadhav — Senior Data Scientist | AI Solutions Architect',
    description: 'A cinematic AI/data command-center portfolio built with Next.js, TypeScript, Three.js, React Three Fiber, and Tailwind CSS.',
    url: 'https://yogeshjadhav.in',
    siteName: 'Yogesh Jadhav Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yogesh Jadhav — Senior Data Scientist | AI Solutions Architect',
    description: 'Immersive 3D portfolio for AI, data science, data engineering, and intelligent systems.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#05070a',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
