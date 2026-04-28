import { useState } from "react";
// ICONS
import { Menu, X } from "lucide-react";
// COMPONENTS
import NavBar from "./NavBar";

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <div>
      <header
        className="fixed top-0 left-0 w-full h-20 flex items-center z-40
     bg-[#A1EEBD]/60
    backdrop-blur-md rounded-2xl md:rounded-b-2xl"
      >
        <div className="w-full px-4 flex justify-between items-center md:px-6 md:grid md:grid-cols-[1fr,3fr,1fr]">
          {/* Logo */}
          <h1>
            <a href="/" className="logo">
              <img
                className="w-[40px]"
                src="/avatar/LOGO.png"
                alt="SuvajitKarmakar"
              />
            </a>
          </h1>

          {/* Navigation */}
          <div className="relative md:justify-self-center">
            <button
              className="menu-button md:hidden"
              onClick={() => setNavOpen((previous) => !previous)}
            >
              {navOpen ? <X /> : <Menu />}
            </button>

            <NavBar navOpen={navOpen} />
          </div>

          {/* Contact */}
          <a
            href="#contact"
            className="button button-secondary max-md:hidden md:justify-self-end"
          >
            Contact
          </a>
        </div>
      </header>
    </div>
  );
};
export default Header;
