import './globals.css';

export const metadata = {
  title: 'Kopi Tempo Doloe | Menu',
  description: 'Demo pemesanan Kopi Tempo Doloe.',
};

export default function RootLayout({ children }) {
  return <html lang="id" data-type="place" data-ground="cream"><body>{children}</body></html>;
}
