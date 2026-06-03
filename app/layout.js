import './globals.css';
import Providers from '../components/Providers';

export const metadata = {
  title: 'Room Booking',
  description: 'Internal meeting room booking system',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
