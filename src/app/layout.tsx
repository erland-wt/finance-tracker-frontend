import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast'

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Personal Finance Tracker",
    template: "%s | Personal Finance Tracker",
  },
  icons: {
    icon: "/icons/logo.svg",
  },
  description: "Kelola keuanganmu dengan cerdas",
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-900">
        {children}
        <Toaster 
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#333',
              color: '#fff',
              borderRadius: '8px',
            },
            success: {
              style: {
                background: '#5AA15D',
              },
            },
            error: {
              style: {
                background: '#FF6F65',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
