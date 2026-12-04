import { LogOut, Menu, Plus, Search, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuthStore } from "../store/useAuthStore";

interface HeaderProps {
  drawerOpen: boolean;
  onToggleDrawer: () => void;
  onNewRecipe?: () => void;
  onSearchClick?: () => void;
}

const Header = ({
  drawerOpen,
  onToggleDrawer,
  onNewRecipe,
  onSearchClick,
}: HeaderProps) => {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-stone-200/80 bg-stone-50/90 px-5 shadow-[0px_1px_8px_0px_rgba(0,0,0,0.03)] backdrop-blur-xl lg:px-6">
      {/* Left: Desktop drawer toggle + Brand */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={drawerOpen ? "Close drawer" : "Open drawer"}
          aria-expanded={drawerOpen}
          onClick={onToggleDrawer}
          className="hidden size-10 items-center justify-center rounded-xl text-stone-700 transition hover:bg-stone-200/60 lg:flex"
        >
          {drawerOpen ? (
            <X className="size-5" strokeWidth={1.75} />
          ) : (
            <Menu className="size-5" strokeWidth={1.75} />
          )}
        </button>

        <Link
          to="/"
          className="font-serif text-xl font-medium leading-7 text-stone-900"
        >
          Resetto
        </Link>
      </div>

      {/* Right: Actions + Account Popover */}
      <div className="flex items-center gap-1.5 lg:gap-2">
        <button
          type="button"
          onClick={onNewRecipe ?? (() => navigate("/recipes/new"))}
          className="hidden items-center gap-1.5 rounded-lg bg-orange-800 px-4 py-2 font-sans text-xs font-semibold leading-4 tracking-wide text-white shadow-[0px_4px_18px_-2px_rgba(45,51,45,0.08)] transition hover:bg-orange-900 lg:inline-flex"
        >
          <Plus className="size-4" strokeWidth={2} />
          <span>New Recipe</span>
        </button>

        {onSearchClick && (
          <button
            type="button"
            aria-label="Search recipes"
            onClick={onSearchClick}
            className="flex size-11 min-h-11 min-w-11 items-center justify-center rounded-full text-stone-700 transition hover:bg-stone-200/60"
          >
            <Search className="size-5" strokeWidth={1.75} />
          </button>
        )}

        {user ? (
          <div ref={menuRef} className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Account menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex size-11 min-h-11 min-w-11 items-center justify-center rounded-full transition hover:bg-stone-200/60 focus:outline-none"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-orange-800 font-sans text-xs font-semibold text-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
                {user.name ? (
                  user.name.charAt(0).toUpperCase()
                ) : (
                  <User className="size-4" strokeWidth={2} />
                )}
              </span>
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg"
              >
                <div className="border-b border-stone-100 px-3 py-2">
                  <p className="truncate font-sans text-xs font-semibold text-stone-900">
                    {user.name}
                  </p>
                  <p className="truncate font-sans text-[11px] text-stone-500">
                    {user.email}
                  </p>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-sans text-xs font-medium text-red-600 transition hover:bg-red-50"
                >
                  <LogOut className="size-4" strokeWidth={1.75} />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="rounded-xl bg-orange-800 px-3.5 py-2 font-sans text-xs font-semibold text-white transition hover:bg-orange-900"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
