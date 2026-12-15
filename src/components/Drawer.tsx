import {
  Bookmark,
  ChefHat,
  Compass,
  FolderHeart,
  Heart,
  Plus,
  type LucideIcon,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router";
import { useAuthStore } from "../store/useAuthStore";

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

const DESKTOP_ITEMS: NavItem[] = [
  { label: "Discover", to: "/", icon: Compass },
  { label: "Collection", to: "/collections", icon: FolderHeart },
  { label: "Favourites", to: "/favorites", icon: Heart },
  { label: "My Recipes", to: "/my-recipes", icon: ChefHat },
];

const MOBILE_LEFT_ITEMS: NavItem[] = [
  { label: "Discover", to: "/", icon: Compass },
  { label: "Collection", to: "/collections", icon: FolderHeart },
];

const MOBILE_RIGHT_ITEMS: NavItem[] = [
  { label: "Saved", to: "/favorites", icon: Bookmark },
  { label: "My Kitchen", to: "/my-recipes", icon: ChefHat },
];

interface DrawerProps {
  open: boolean;
  onNewRecipe?: () => void;
}

const Drawer = ({ open, onNewRecipe }: DrawerProps) => {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const handleNewRecipe = () => {
    if (onNewRecipe) {
      onNewRecipe();
      return;
    }
    navigate("/recipes/new");
  };

  return (
    <>
      {/* Desktop Side Drawer */}
      {open && (
        <aside
          aria-label="Sidebar navigation"
          className={`${
            open ? "w-64" : "w-20"
          } hidden shrink-0 flex-col border-r border-stone-200 bg-white transition-all lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:overflow-y-auto`}
        >
          <nav className="flex flex-col gap-1">
            {DESKTOP_ITEMS.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-sans text-xs font-semibold leading-4 tracking-wide transition ${
                    isActive
                      ? "bg-orange-800/10 text-orange-800"
                      : "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
                  }`
                }
              >
                <Icon className="size-5 shrink-0" strokeWidth={1.75} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          
        </aside>
      )}

      {/* Mobile Bottom Dock */}
      <nav
        aria-label="Bottom navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex h-16 w-full items-end justify-center border-t border-stone-200/70 bg-stone-50/95 px-1 pb-2.5 shadow-[0px_-2px_12px_0px_rgba(0,0,0,0.04)] backdrop-blur-xl lg:hidden"
      >
        <div className="flex w-full max-w-[512px] items-end justify-between">
          {MOBILE_LEFT_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex min-h-11 w-20 flex-col items-center justify-center gap-0.5 py-[3px] font-sans text-xs font-semibold leading-4 tracking-wide transition ${
                  isActive ? "text-orange-800" : "text-stone-500"
                }`
              }
            >
              <Icon className="size-5" strokeWidth={1.75} />
              <span>{label}</span>
            </NavLink>
          ))}

          <div className="flex min-h-11 w-20 items-center justify-center pb-4">
            <button
              type="button"
              aria-label="Create new recipe"
              onClick={handleNewRecipe}
              className="flex size-12 min-h-11 min-w-11 items-center justify-center rounded-full bg-orange-800 text-white shadow-[0px_4px_18px_-2px_rgba(45,51,45,0.22)] transition hover:bg-orange-900"
            >
              <Plus className="size-6" strokeWidth={2} />
            </button>
          </div>

          {MOBILE_RIGHT_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex min-h-11 w-20 flex-col items-center justify-center gap-0.5 py-[3px] font-sans text-xs font-semibold leading-4 tracking-wide transition ${
                  isActive ? "text-orange-800" : "text-stone-500"
                }`
              }
            >
              <Icon className="size-5" strokeWidth={1.75} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Drawer;
