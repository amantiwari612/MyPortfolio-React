import { Button } from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" }
];
export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 transition-all duration-500 ${isScrolled ? "glass-strong py-3" : "bg-transparent py-5"} z-50`}
    >
      <nav className="max-w-[1440px] mx-auto px-6 flex item-center justify-between">
        <a
          href="#"
          className="text-3xl font-bold tracking-tight hover:text-primary"
        >
          Aman Tiwari<span className="text-primary">.</span>
        </a>
        <div className="hidden md:flex items-center">
          <div className="relative rounded-full px-2 py-1 flex items-center gap-5
            backdrop-blur-xl bg-white/5
            border border-white/10
            shadow-[0_8px_30px_rgba(0,0,0,0.25)]
            before:absolute before:inset-0 before:rounded-full
            before:bg-gradient-to-b before:from-white/10 before:to-transparent
            before:pointer-events-none">

            {navLinks.map((link, index) => {
              return (
                <a
                  href={link.href}
                  key={index}
                  className="
                    relative px-5 py-2 text-sm font-medium
                    text-muted-foreground
                    rounded-full
                    transition-all duration-300 ease-out

                    hover:text-foreground
                    hover:bg-white/10
                    hover:shadow-[0_0_12px_rgba(255,255,255,0.12)]

                    active:scale-95
                  "
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
        <div className="hidden md:block">
          <Button href="#contact" size="sm">Contact Me</Button>
        </div>

        <button
          className="md:hidden p-2 text-foreground cursor-pointer"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* {Mobile Menu Button} */}
      </nav>
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[72px] z-40 px-4 animate-slide-down">

          <div
            className="
        relative rounded-2xl
        backdrop-blur-xl
        bg-neutral-900/90
        border border-white/10
        shadow-[0_20px_60px_rgba(0,0,0,0.55)]
        overflow-hidden
      "
          >

            {/* subtle glass highlight */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

            <div className="relative container mx-auto px-6 py-6 flex flex-col gap-2">

              {navLinks.map((link, index) => (
                <a
                  href={link.href}
                  key={index}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="
              px-4 py-3
              rounded-xl
              text-lg font-medium
              text-neutral-200
              transition-all duration-300

              hover:text-white
              hover:bg-white/10
              active:scale-95
            "
                >
                  {link.label}
                </a>
              ))}

              <div className="my-2 h-px bg-white/10" />

              <Button
                href="#contact"
                size="sm"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full rounded-xl"
              >
                Contact Me
              </Button>

            </div>
          </div>
        </div>
      )}
    </header>
  );
};
