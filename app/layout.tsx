import type { Metadata, Viewport } from 'next';
import './globals.css';

const titulo = 'Ayla • 1 aninho';
const descricao = 'Você é nosso convidado especial! 31 de janeiro, às 17 horas.';

export const metadata: Metadata = {
  // Defina NEXT_PUBLIC_SITE_URL com o endereço final para a prévia do link no WhatsApp
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: titulo,
  description: descricao,
  openGraph: { title: titulo, description: descricao, images: ['/hero.jpg'], locale: 'pt_BR', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#f8eafa' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
