import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const links = [
    {
      name: "Explosion",
      href: "#explosion",
    },
    {
      name: "Lab",
      href: "#ingredient-lab",
    },
    {
      name: "X-Ray",
      href: "#xray",
    },
    {
      name: "Reviews",
      href: "#reviews",
    },
  ];

  return (
    <header
      className={`
        fixed
        top-0
        left-0
        z-50
        w-full
        transition-all
        duration-500
        ${
          scrolled
            ? "bg-black/40 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }
      `}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}

        <a
          href="/"
          className="
            text-lg
            sm:text-xl
            font-black
            tracking-[0.25em]
          "
        >
          BOOMBURGER
        </a>

        {/* Desktop Nav */}

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
                text-white/70
                transition
                hover:text-orange-400
              "
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Button */}

        <a
          href="#cta"
          className="
            hidden
            md:block
            rounded-full
            border
            border-orange-500
            px-5
            py-2
            transition-all
            duration-300
            hover:bg-orange-500
          "
        >
          Order Now
        </a>

        {/* Mobile Menu Button */}

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}

      {isOpen && (
        <div
          className="
            md:hidden
            border-t
            border-white/10
            bg-black/95
            backdrop-blur-xl
          "
        >
          <div className="flex flex-col gap-6 px-6 py-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="
                  text-lg
                  text-white/70
                  transition
                  hover:text-orange-400
                "
              >
                {link.name}
              </a>
            ))}

            <a
              href="#cta"
              onClick={() => setIsOpen(false)}
              className="
                mt-4
                rounded-full
                bg-orange-500
                px-6
                py-3
                text-center
                font-semibold
              "
            >
              Order Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
