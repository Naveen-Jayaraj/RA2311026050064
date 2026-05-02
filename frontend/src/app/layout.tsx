import type { Metadata } from 'next';
import './globals.css';
import AppProvider from './AppProvider';
import Navbar from '../components/Navbar';

export const metadata: Metadata = {
  title: 'CampusNotify',
  description: 'Campus Notifications Application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Navbar />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
