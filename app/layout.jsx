import './globals.css';

export const metadata = {
  title: 'Luxury Travel Social Agent',
  description: 'Generate luxury travel content for social media',
  icons: { icon: '/icon.png' }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
