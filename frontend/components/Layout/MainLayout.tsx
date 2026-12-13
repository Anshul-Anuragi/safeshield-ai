import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

interface Props {
  children: React.ReactNode;
}

export default function MainLayout({
  children,
}: Props) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        {children}
      </main>

      <Footer />
    </div>
  );
}