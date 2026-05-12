import { useDispatch, useSelector } from "react-redux";
import { setActiveMenu, toggleMobileMenu, closeMobileMenu } from "../store/store";
import { navMenus } from "../data/xboxData";

// SVG Icons
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
);
const CartIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);
const UserIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);

export default function Navbar() {
  const dispatch = useDispatch();
  const { activeMenu, menuOpen } = useSelector((s) => s.nav);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center px-6 md:px-10 h-[60px] bg-black/60 backdrop-blur-md">
      {/* Logo group */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <a href="https://www.microsoft.com" target="_blank" rel="noreferrer">
          <img
            src="https://www.vyopta.com/wp-content/uploads/2019/08/Microsoft-Logo-White.png"
            alt="Microsoft"
            className="h-6 w-auto object-contain"
          />
        </a>
        <img
          src="https://cdn2.steamgriddb.com/logo/ed91ddfebfceb0a4a82726f11a6046e1.png"
          alt="Xbox"
          className="h-8 w-auto object-contain"
        />
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-5 ml-10 text-white text-sm font-semibold">
        {navMenus.map((item) => (
          <button
            key={item}
            onClick={() => dispatch(setActiveMenu(item))}
            className={`flex items-center gap-1 hover:text-gray-300 transition-colors whitespace-nowrap ${
              activeMenu === item ? "underline" : ""
            }`}
          >
            {item}
            <svg className="w-2.5 h-2.5 opacity-70" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
            </svg>
          </button>
        ))}
      </div>

      {/* Right Menu */}
      <div className="hidden lg:flex items-center gap-4 ml-auto text-white text-sm font-semibold">
        <button className="flex items-center gap-1 hover:text-gray-300 transition-colors">
          All Microsoft
          <svg className="w-2.5 h-2.5 opacity-70" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
          </svg>
        </button>
        <button className="hover:text-gray-300 transition-colors" title="Search"><SearchIcon /></button>
        <button className="hover:text-gray-300 transition-colors" title="Cart"><CartIcon /></button>
        <button className="hover:text-gray-300 transition-colors" title="Profile"><UserIcon /></button>
      </div>

      {/* Mobile hamburger */}
      <button
        className="lg:hidden ml-auto text-white flex flex-col gap-1.5"
        onClick={() => dispatch(toggleMobileMenu())}
      >
        <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-[60px] left-0 w-full bg-black/95 flex flex-col px-6 py-4 gap-3 lg:hidden">
          {navMenus.map((item) => (
            <button
              key={item}
              onClick={() => dispatch(closeMobileMenu())}
              className="text-left text-white font-semibold py-2 border-b border-white/10 hover:text-gray-300 transition-colors"
            >
              {item}
            </button>
          ))}
          <div className="flex gap-4 pt-2 text-white">
            <SearchIcon /><CartIcon /><UserIcon />
          </div>
        </div>
      )}
    </nav>
  );
}
