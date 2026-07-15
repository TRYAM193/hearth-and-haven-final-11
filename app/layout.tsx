import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hearth & Haven",
  description: "Experience rustic charm and culinary excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-background text-foreground">
        <header className="bg-primary text-primary-foreground py-4 px-6 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Hearth & Haven</h1>
            <nav className="space-x-4">
              <a href="#menu" className="hover:underline">Menu</a>
              <a href="#book" className="hover:underline">Book a Table</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
