import { useState, useEffect } from "react";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Users,
  Calendar,
  Palmtree,
  Flame,
  Sparkles,
  ChevronRight,
  Star,
  Image as ImageIcon,
  PhoneCall,
} from "lucide-react";

import img1 from "./images/other/1.jpeg";
import img2 from "./images/rooms/2.jpeg";
import img3 from "./images/other/3.jpeg";
import img4 from "./images/rooms/4.jpeg";
import img5 from "./images/other/5.jpeg";
import img6 from "./images/other/6.jpeg";
import img7 from "./images/rooms/7.jpeg";
import img8 from "./images/other/8.jpeg";
import img9 from "./images/other/9.jpeg";
import img10 from "./images/other/10.jpeg";
import img11 from "./images/rooms/11.jpeg";
import img12 from "./images/other/12.jpeg";
import img17 from "./images/rooms/17.jpeg";
import img20 from "./images/rooms/20.jpeg";
import img21 from "./images/rooms/21.jpeg";
import img22 from "./images/rooms/22.jpeg";
import img23 from "./images/rooms/23.jpeg";
import OwnersSection from "./components/OwnersSection";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(
    new Set()
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const galleryImages = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
    img10,
    img11,
    img12,
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-white shadow-lg py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 animate-fade-in">
              <Palmtree
                className={`w-8 h-8 transition-all duration-300 ${
                  scrolled ? "text-emerald-600" : "text-white"
                }`}
              />
              <span
                className={`text-2xl font-light tracking-wide ${
                  scrolled ? "text-gray-900" : "text-white"
                }`}
              >
                Ceylone Retreat
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden space-x-8 md:flex">
              {["Home", "About", "Rooms", "Gallery", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-light tracking-wider hover:text-emerald-500 transition-all duration-300 hover:scale-110 ${
                    scrolled ? "text-gray-700" : "text-white"
                  }`}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="transition-transform duration-300 md:hidden hover:scale-110"
            >
              {isMenuOpen ? (
                <X
                  className={`transition-all duration-300 ${
                    scrolled ? "text-gray-900" : "text-white"
                  }`}
                />
              ) : (
                <Menu
                  className={`transition-all duration-300 ${
                    scrolled ? "text-gray-900" : "text-white"
                  }`}
                />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-white shadow-lg overflow-hidden transition-all duration-500 ${
            isMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-2">
            {["Home", "About", "Rooms", "Gallery", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full py-2 text-left text-gray-700 transition-all duration-300 hover:text-emerald-600 hover:translate-x-2"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen overflow-hidden">
        <img
          src={img6}
          alt="Palm paradise"
          className="absolute inset-0 object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/50" />
        <div className="relative flex items-center justify-center h-full text-center">
          <div className="max-w-3xl text-white">
            <h1 className="mb-6 text-5xl font-light md:text-7xl">
              Your Serene Escape
            </h1>
            <p className="mb-10 text-xl">
              Discover tranquility among palm trees in Hikkaduwa
            </p>
            <button
              onClick={() => scrollToSection("rooms")}
              className="px-10 py-4 text-sm tracking-widest transition-all duration-300 rounded-sm bg-emerald-600 hover:bg-emerald-700 hover:scale-105"
            >
              EXPLORE ROOMS
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-6xl px-4 mx-auto text-center">
          <h2 className="mb-8 text-4xl font-light text-gray-900 md:text-5xl">
            About Ceylone Retreat
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Ceylone Retreat Hikkaduwa offers peaceful accommodation surrounded by
            nature, blending modern comforts with Sri Lankan coastal charm.
          </p>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-24 bg-white">
        <div className="max-w-6xl px-4 mx-auto text-center">
          <h2 className="mb-8 text-4xl font-light text-gray-900 md:text-5xl">
            Our Rooms
          </h2>
          <p className="max-w-3xl mx-auto mb-12 text-lg text-gray-600">
            Choose from our comfortable accommodations.
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            {/* images */}
            {[
              {
                title: "Single Room A/C",
                price: "4,500",
                img: img11,
              },
              {
                title: "Single Room Non A/C",
                price: "3,500",
                img: img23,
              },
              {
                title: "Double Room A/C",
                price: "5,500",
                img: img20,
              },
              {
                title: "Double Room Non A/C",
                price: "4,500",
                img: img22,
              },
              {
                title: "Triple Room A/C",
                price: "7,500",
                img: img17,
              },
              {
                title: "Triple Room Non A/C",
                price: "6,000",
                img: img21,
              },
            ].map((room) => (
              <div
                key={room.title}
                className="overflow-hidden transition-all duration-500 bg-white rounded-sm shadow-lg group hover:shadow-2xl hover:-translate-y-2"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={room.img}
                    alt={room.title}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-2xl font-light text-gray-900 transition-colors duration-300 group-hover:text-emerald-600">
                    {room.title}
                  </h3>
                  <p className="mb-4 text-gray-600">LKR {room.price} / night</p>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="w-full py-3 text-sm tracking-widest text-white transition-all duration-300 rounded-sm bg-emerald-600 hover:bg-emerald-700 hover:shadow-lg"
                  >
                    BOOK NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Gallery Section */}
      <section id="gallery" className="py-24 bg-gray-50">
        <div className="px-4 mx-auto text-center max-w-7xl">
          <div className="flex justify-center mb-6">
            <ImageIcon className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="mb-8 text-4xl font-light text-gray-900 md:text-5xl">
            Our Gallery
          </h2>
          <p className="max-w-2xl mx-auto mb-16 text-lg text-gray-600">
            Explore the scenic views, cozy interiors, and tropical surroundings
            of Ceylone Retreat Hikkaduwa.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {galleryImages.map((src, i) => (
              <div
                key={i}
                className="overflow-hidden transition-all duration-500 rounded-sm shadow-lg hover:shadow-2xl"
              >
                <img
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  className="object-cover w-full h-64 transition-transform duration-700 hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owners Section */}
        <OwnersSection />

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-100">
        <div className="max-w-6xl px-4 mx-auto text-center">
          <h2 className="mb-8 text-4xl font-light text-gray-900 md:text-5xl">
            Get in Touch
          </h2>
          <p className="max-w-3xl mx-auto mb-8 text-lg text-gray-600">
            Reach out to us for reservations or inquiries.
          </p>
          <div className="space-y-3 text-gray-700">
            <p>
              <Phone className="inline w-5 h-5 mr-2 text-emerald-600" /> (077)
              767 0333
            </p>
            <p>
              <PhoneCall className="inline w-5 h-5 mr-2 text-emerald-600" />{" "}
              (065) 205 3680
            </p>
            <p>
              <Mail className="inline w-5 h-5 mr-2 text-emerald-600" />{" "}
              info@ceyloneretreat.com
            </p>
            <p>
              <MapPin className="inline w-5 h-5 mr-2 text-emerald-600" />{" "}
              Hikkaduwa, Sri Lanka
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-white bg-gray-900">
        <p className="text-sm text-gray-400">
          © 2025 Ceylone Retreat Hikkaduwa. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
