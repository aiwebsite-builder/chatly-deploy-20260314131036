import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Menu from "./components/Menu";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <Hero />
      <Story />
      <Menu />
      <Location />
      <Footer />
    </main>
  );
}
