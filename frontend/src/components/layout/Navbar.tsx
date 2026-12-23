"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/context/NotificationContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  Menu,
  Heart,
  User,
  ChevronDown,
  LogOut,
  Bell,
  Wallet,
  Gift,
  Search,
  Car,
  IndianRupee,
  Sparkles,
  FileSearch,
  Wrench,
} from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    logout();
    router.push("/");
    setOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/buy?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navLinks = [
    { href: "/buy", label: "Buy Used Car", icon: Car },
    { href: "/sell", label: "Sell Car", icon: Car },
    { href: "/loans", label: "Car Loans", icon: IndianRupee },
    { href: "/challan", label: "Challan", icon: FileSearch },
    { href: "/car-check", label: "Car Check", icon: Car },
    { href: "/maintenance", label: "Maintenance", icon: Wrench },
    { href: "/smart-match", label: "Find my match", icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-cars24-border">
      <div className="max-w-[1400px] mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-cars24-blue rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-lg">C</span>
          </div>
          <span className="font-black text-xl text-cars24-blue tracking-tight">
            CARS24
          </span>
        </Link>

        {/* Desktop Search Bar */}
        <div className="hidden lg:flex items-center w-full max-w-md mx-8">
          <form onSubmit={handleSearch} className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cars24-text-muted" />
            <input
              type="text"
              placeholder="Search for cars, brands, models..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-cars24-border rounded-full focus:ring-2 focus:ring-cars24-blue focus:border-transparent outline-none text-sm"
            />
          </form>
        </div>

        {/* Center Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-cars24-blue"
                    : "text-cars24-text-muted hover:text-cars24-blue"
                }`}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/wishlist"
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-cars24-text-muted hover:text-cars24-blue hover:bg-cars24-light rounded-full transition-colors"
          >
            <Heart className="h-4 w-4" />
            Wishlist
          </Link>

          {user ? (
            <>
              <Link
                href="/notifications"
                className="relative p-2 text-cars24-text-muted hover:text-cars24-blue transition-colors"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-cars24-orange text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Link>

              <Link
                href="/wallet"
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-cars24-text-muted hover:text-cars24-blue hover:bg-cars24-light rounded-full transition-colors"
              >
                <Wallet className="h-4 w-4" />
                Wallet
              </Link>

              <Link
                href="/referrals"
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-cars24-text-muted hover:text-cars24-blue hover:bg-cars24-light rounded-full transition-colors"
              >
                <Gift className="h-4 w-4" />
                Refer & Earn
              </Link>

              <div className="relative">
                <Link
                  href="/profile"
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-cars24-text-muted hover:bg-cars24-light rounded-full border border-cars24-border transition-colors"
                >
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="bg-cars24-blue text-white text-xs font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span>Account</span>
                  <ChevronDown className="h-3 w-3" />
                </Link>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleLogout}
                className="h-8 px-3 text-cars24-text-muted hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-cars24-text-muted hover:text-cars24-blue hover:bg-cars24-light rounded-full transition-colors"
              >
                <User className="h-4 w-4" />
                Account
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 text-sm font-medium bg-cars24-blue text-white hover:bg-cars24-blue-dark rounded-lg transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile */}
        <div className="flex lg:hidden items-center gap-2">
          {user && (
            <Link
              href="/notifications"
              className="relative p-2 text-cars24-text-muted hover:text-cars24-blue"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 bg-cars24-orange text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Link>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="inline-flex items-center justify-center h-9 w-9 rounded-lg hover:bg-cars24-light cursor-pointer">
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetTitle className="flex items-center gap-2">
                <div className="w-6 h-6 bg-cars24-blue rounded flex items-center justify-center">
                  <span className="text-white font-black text-sm">C</span>
                </div>
                <span className="font-black text-lg text-cars24-blue">CARS24</span>
              </SheetTitle>
              <div className="flex flex-col gap-1 mt-8 border-t pt-4">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        pathname === link.href
                          ? "bg-cars24-light text-cars24-blue"
                          : "text-cars24-text-muted hover:bg-cars24-light hover:text-cars24-blue"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </Link>
                  );
                })}
                <div className="border-t my-2" />
                {user ? (
                  <>
                    <Link
                      href="/notifications"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-cars24-text-muted hover:bg-cars24-light"
                    >
                      <Bell className="h-4 w-4" />
                      Notifications
                    </Link>
                    <Link
                      href="/wallet"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-cars24-text-muted hover:bg-cars24-light"
                    >
                      <Wallet className="h-4 w-4" />
                      My Wallet
                    </Link>
                    <Link
                      href="/referrals"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-cars24-text-muted hover:bg-cars24-light"
                    >
                      <Gift className="h-4 w-4" />
                      Refer & Earn
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-cars24-text-muted hover:bg-cars24-light"
                    >
                      <User className="h-4 w-4" />
                      My Account
                    </Link>
                    <Button
                      variant="destructive"
                      className="mt-4 w-full"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setOpen(false)}>
                      <Button variant="outline" className="w-full">
                        Login
                      </Button>
                    </Link>
                    <Link href="/register" onClick={() => setOpen(false)}>
                      <Button className="w-full bg-cars24-blue hover:bg-cars24-blue-dark">
                        Register
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
