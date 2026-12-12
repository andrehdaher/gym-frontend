import useSettings from "../../hooks/useSettings";
import { Menu, X } from "lucide-react";
import Topbar from "../navigation/Topbar";

interface HeaderProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  direction?: "rtl" | "ltr";
}

const Header = ({
  isMenuOpen,
  onToggleMenu,
  direction,
}: HeaderProps) => {
  const { club } = useSettings();
  return (
    <Topbar title={club.name} direction={direction} action={<button
        type="button"
        onClick={onToggleMenu}
        className="rounded-md p-2 focus-visible:outline-2 focus-visible:outline-rust md:hidden"
        aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
      >{isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}</button>} />
  );
};

export default Header;
