
import Navbar from "@/components/Navbar";
import "./globals.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-200">
        <Navbar/>
        {children}
      </body>
    </html>
  )
}
