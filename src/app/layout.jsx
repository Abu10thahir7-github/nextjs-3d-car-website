import './globals.css';

export const metadata = {
  title: '3D Website',
  description: 'Next.js 3D website using Three.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
