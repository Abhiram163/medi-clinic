import { useLocation } from '@tanstack/react-router';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SearchIcon from '@mui/icons-material/Search';
import { formatFullDate } from '@/utils/helpers';

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/patients': 'Patients',
  '/appointments': 'Appointments',
  '/billing': 'Billing',
  '/prescriptions': 'Prescriptions',
};

export default function Header() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'Page';

  return (
    <header className="glass-card sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/50 px-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        <p className="text-xs text-muted-foreground">{formatFullDate()}</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 md:flex">
          <SearchIcon style={{ fontSize: 18 }} className="text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="w-48 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
        </div>

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <NotificationsNoneIcon style={{ fontSize: 20 }} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
        </button>

        {/* User avatar */}
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          AD
        </div>
      </div>
    </header>
  );
}
