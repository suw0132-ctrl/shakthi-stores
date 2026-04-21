import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Shakthi Stores | Sri Lankan Chilli & Spices in the UK",
  description:
    "Authentic Sri Lankan chilli powder and spices imported to the UK. Retail and wholesale available.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar variant="dark"/>
        <main className="mx-auto max-w-6xl px-4 py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}