import './globals.css';

export const metadata = {
  title: 'Bee Farmer | Dan Gallagher',
  description: 'Mobile-first digital business card for Bee Farmer Dan Gallagher.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
