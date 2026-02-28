import { Search, Bell, Menu, User, Settings, LogOut } from 'lucide-react';
import { useSession } from 'next-auth/react';

interface NavbarProps {
  title: string;
  toggleSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ title, toggleSidebar }) => {
  const { data: session, status } = useSession();

  return (
    <nav className="h-20 bg-white/80 backdrop-blur-md border-b border-amber-100 px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-amber-50 rounded-lg lg:hidden text-amber-600"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800 capitalize tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="hidden md:flex items-center relative">
          <Search className="w-4 h-4 absolute left-3 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="pl-10 pr-4 py-2 bg-rose-50/50 border border-rose-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 w-64 transition-all"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-full transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>

        {/* User Profile Dropdown */}
        <div className="group relative">
          <button className="flex items-center gap-2 p-1 pr-3 hover:bg-rose-50 rounded-full transition-all">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-400 to-rose-400 flex items-center justify-center text-white font-bold shadow-md">
              HI
            </div>
            <span className="hidden sm:block text-sm font-semibold text-gray-700">{session?.user?.name}</span>
          </button>
          
          {/* Dropdown Menu */}
          <div className="absolute right-0 mt-2 w-48 bg-white border border-amber-100 rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
            <div className="p-2 space-y-1">
              <a href="#profile" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-rose-50 rounded-xl">
                <User className="w-4 h-4" /> Profile
              </a>
              <a href="#settings" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-rose-50 rounded-xl">
                <Settings className="w-4 h-4" /> Settings
              </a>
              <hr className="border-rose-50 my-1" />
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-500 hover:bg-rose-50 rounded-xl">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;