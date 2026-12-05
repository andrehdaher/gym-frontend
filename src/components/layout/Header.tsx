import { Menu, X } from "lucide-react";

interface HeaderProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

const Header = ({
  isMenuOpen,
  onToggleMenu,
}: HeaderProps) => {
  return (
    <header
      className="flex h-[var(--layout-topbar-height)] shrink-0 items-center
                 gap-4 border-b border-border
                 bg-white px-4 md:px-6 xl:px-10"
    >
      <button
        type="button"
        onClick={onToggleMenu}
        className="rounded-md p-2 hover:bg-gray-100 md:hidden"
        aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
      >
        {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <span className="text-base font-medium">
        نادي INDEX
      </span>
    </header>
  );
};

export default Header;
