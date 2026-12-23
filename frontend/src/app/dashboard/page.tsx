"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { walletAPI, referralsAPI, appointmentsAPI, wishlistAPI, carsAPI } from "@/lib/api/client";
import { useAuth } from "@/context/AuthContext";
import {
  Wallet,
  Gift,
  Calendar,
  Heart,
  ArrowRight,
  Truck,
  IndianRupee,
  User,
  LogOut,
  ChevronRight,
  Star,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const [wallet, setWallet] = useState<any>(null);
  const [referralStats, setReferralStats] = useState<any>(null);
  const [appointments, setAppointments] = useState<any>([]);
  const [wishlistCars, setWishlistCars] = useState<any>([]);
  const [myListings, setMyListings] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [listingsError, setListingsError] = useState("");

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push("/login");
      return;
    }
    loadData();
  }, [authLoading, user, router]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [wRes, rRes, aRes, wlRes, mRes] = await Promise.allSettled([
        walletAPI.getWallet(),
        referralsAPI.getStats(),
        appointmentsAPI.getMy(),
        wishlistAPI.getAll(),
        carsAPI.getMyListings(),
      ]);

      if (wRes.status === "fulfilled") setWallet(wRes.value.data);
      if (rRes.status === "fulfilled") setReferralStats(rRes.value.data);
      if (aRes.status === "fulfilled") setAppointments(aRes.value.data || []);
      if (wlRes.status === "fulfilled") setWishlistCars(wlRes.value.data || []);
      if (mRes.status === "fulfilled") {
        const data = mRes.value.data;
        setMyListings(Array.isArray(data) ? data : data?.cars ?? data?.Cars ?? []);
        setListingsError("");
      } else {
        setListingsError("Couldn't load your listings. Please refresh and try again.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const refreshListings = async () => {
    setListingsError("");
    try {
      const res = await carsAPI.getMyListings();
      const data = res.data;
      setMyListings(Array.isArray(data) ? data : data?.cars ?? data?.Cars ?? []);
    } catch {
      setListingsError("Couldn't load your listings. Please refresh and try again.");
    }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Star },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "referrals", label: "Refer & Earn", icon: Gift },
    { id: "appointments", label: "Appointments", icon: Calendar },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "listings", label: "My Listings", icon: Truck },
  ];

  const renderOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        title="Wallet Balance"
        value={`₹${wallet?.Balance?.toLocaleString("en-IN") || 0}`}
        icon={Wallet}
        color="bg-blue-50 text-blue-600"
      />
      <StatCard
        title="Referral Points"
        value={`${referralStats?.TotalPointsEarned || 0}`}
        icon={Gift}
        color="bg-orange-50 text-orange-600"
      />
      <StatCard
        title="Pending Appointments"
        value={`${appointments.filter((a: any) => a.Status === "Pending").length}`}
        icon={Calendar}
        color="bg-purple-50 text-purple-600"
      />
      <StatCard
        title="Wishlisted Cars"
        value={`${wishlistCars.length}`}
        icon={Heart}
        color="bg-rose-50 text-rose-600"
      />
    </div>
  );

  const renderWallet = () => (
    <div className="space-y-6">
      <div className="bg-cars24-blue rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-blue-100 text-sm">Available Balance</p>
            <h2 className="text-4xl font-black">
              ₹{wallet?.Balance?.toLocaleString("en-In") || 0}
            </h2>
          </div>
          <div className="text-right">
            <p className="text-blue-200 text-sm">Total Earned</p>
            <p className="text-white font-medium">
              ₹{wallet?.TotalEarned?.toLocaleString("en-IN") || 0}
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <Button
            variant="outline"
            className="text-white border-white/30 hover:bg-white/20"
            onClick={() => setActiveTab("referrals")}
          >
            Earn More Points
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Earned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-cars24-text-dark">
              ₹{wallet?.TotalEarned?.toLocaleString("en-IN") || 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Redeemed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-cars24-text-dark">
              ₹{wallet?.TotalRedeemed?.toLocaleString("en-IN") || 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Min Redeem Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-cars24-text-dark">
              ₹100
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          {wallet?.Transactions?.length ? (
            <div className="space-y-4">
              {wallet.Transactions.slice(0, 10).map((tx: any) => (
                <div key={tx.Id} className="flex items-center justify-between py-3 border-b border-cars24-border last:border-0">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        tx.Type === "credit"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      {tx.Type === "credit" ? (
                        <Plus className="h-5 w-5" />
                      ) : (
                        <Minus className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-cars24-text-dark">
                        {tx.Description}
                      </p>
                      <p className="text-xs text-cars24-text-muted">
                        {new Date(tx.CreatedAt).toLocaleDateString("en-IN")}
                      </p>
                    </div>
                  </div>
                  <span className={`font-medium ${
                    tx.Type === "credit" ? "text-emerald-600" : "text-rose-600"
                  }`}>
                    {tx.Type === "credit" ? "+" : "-"} ₹{tx.Amount.toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-cars24-text-muted">
              <Wallet className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p>No transactions yet</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderReferrals = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-cars24-blue to-cars24-blue-dark rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-2xl font-black mb-2">Refer & Earn</h2>
            <p className="text-blue-100">
              Share your referral code and earn points when your friends buy or service a car.
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black">
              {referralStats?.CurrentCode?.Code || "GENERATE"}
            </div>
            <button className="mt-2 text-xs text-blue-200 hover:text-white underline">
              Copy Code
            </button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-8 border-t border-white/20 pt-6">
          <div>
            <div className="text-xs text-blue-200 uppercase tracking-wider mb-1">
              Total Referred
            </div>
            <div className="text-2xl font-black">{referralStats?.TotalReferred || 0}</div>
          </div>
          <div>
            <div className="text-xs text-blue-200 uppercase tracking-wider mb-1">
              Completed
            </div>
            <div className="text-2xl font-black">{referralStats?.CompletedReferrals || 0}</div>
          </div>
          <div>
            <div className="text-xs text-blue-200 uppercase tracking-wider mb-1">
              Points Earned
            </div>
            <div className="text-2xl font-black">{referralStats?.TotalPointsEarned || 0}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Your Rewards</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <RewardItem
              title="Referral Sign-up Bonus"
              points="+250"
              type="credit"
              desc="When your friend registers with your code"
            />
            <RewardItem
              title="Referral Completion Bonus"
              points="+500"
              type="credit"
              desc="When your friend completes a purchase"
            />
            <RewardItem
              title="Appointment Bonus"
              points="+200"
              type="credit"
              desc="When your friend completes an appointment"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Referrals</CardTitle>
          </CardHeader>
          <CardContent>
            {referralStats?.Referrals?.length ? (
              <div className="space-y-4">
                {referralStats.Referrals.map((r: any) => (
                  <div key={r.Id} className="flex items-center justify-between py-3 border-b border-cars24-border last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-cars24-light flex items-center justify-center">
                        <User className="h-5 w-5 text-cars24-text-muted" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-cars24-text-dark">
                          {r.ReferredUserName || "Anonymous"}
                        </p>
                        <p className="text-xs text-cars24-text-muted">
                          {r.Status === "completed" ? "Completed" : "Pending"}
                        </p>
                      </div>
                    </div>
                    <span className={`font-medium ${
                      r.Status === "completed" ? "text-emerald-600" : "text-cars24-text-muted"
                    }`}>
                      {r.Status === "completed" ? `+₹${r.ReferrerReward}` : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-cars24-text-muted">
                <Gift className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No referrals yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-black text-cars24-text-dark">My Appointments</h2>
        <Link
          href="/buy"
          className="text-sm font-medium text-cars24-blue flex items-center gap-1 hover:underline"
        >
          Book New <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {appointments.length ? (
        <div className="space-y-4">
          {appointments.map((apt: any) => (
            <Card key={apt.Id} className="border-cars24-border shadow-sm">
              <CardContent className="p-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-cars24-text-dark">
                      {apt.Car?.Title || "Car Inspection"}
                    </p>
                    <p className="text-sm text-cars24-text-muted">
                      {new Date(apt.Date).toLocaleDateString("en-IN")} • {apt.Time}
                    </p>
                    <p className="text-xs text-cars24-text-muted">{apt.Location}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        apt.Status === "Pending"
                          ? "outline"
                          : apt.Status === "Confirmed"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {apt.Status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="py-12 text-center border-cars24-border">
          <CardContent>
            <Calendar className="h-12 w-12 mx-auto mb-4 text-cars24-text-muted opacity-30" />
            <h3 className="font-bold text-cars24-text-dark mb-2">No Appointments</h3>
            <p className="text-cars24-text-muted mb-4">
              You haven't booked any test drives or inspections yet.
            </p>
            <Link href="/buy" className="text-sm font-medium text-cars24-blue hover:underline">
              Browse Cars to Book
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderWishlist = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-black text-cars24-text-dark">My Wishlist</h2>
      {wishlistCars.length ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistCars.map((car: any) => (
            <Card key={car.CarId} className="border-cars24-border hover:shadow-cars24 transition-all">
              <div className="h-48 overflow-hidden">
                <img
                  src={car.ImageUrl}
                  alt={car.Title}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-sm text-cars24-text-dark line-clamp-1 mb-1">
                  {car.Title}
                </h3>
                <p className="text-lg font-black text-cars24-blue">
                  ₹{car.Price.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-cars24-text-muted">
                  {car.Year} • {car.KmDriven?.toLocaleString()} km • {car.Location}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="py-16 text-center border-cars24-border">
          <CardContent>
            <Heart className="h-12 w-12 mx-auto mb-4 text-cars24-text-muted opacity-30" />
            <h3 className="font-bold text-cars24-text-dark mb-2">Your Wishlist is Empty</h3>
            <p className="text-cars24-text-muted mb-4">
              Save your favorite cars to view them later.
            </p>
            <Link href="/buy" className="text-sm font-medium text-cars24-blue hover:underline">
              Browse Cars
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderListings = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-black text-cars24-text-dark">My Listings</h2>
      {listingsError ? (
        <Card className="border-cars24-border"><CardContent className="p-5 text-sm text-red-600">{listingsError}</CardContent></Card>
      ) : myListings.length ? (
        <div className="space-y-4">
          {myListings.map((car: any) => (
            <Card key={car.id ?? car.Id} className="border-cars24-border hover:shadow-cars24 transition-all">
              <CardContent className="p-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={car.imageUrl ?? car.ImageUrl ?? ""}
                      alt={car.title ?? car.Title ?? "Listed car"}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                    <div>
                      <p className="font-bold text-cars24-text-dark">{car.title ?? car.Title}</p>
                      <p className="text-xs text-cars24-text-muted">
                        {car.location ?? car.Location} • Listed {new Date(car.createdAt ?? car.CreatedAt ?? Date.now()).toLocaleDateString("en-IN")}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-cars24-blue">
                      ₹{(Number(car.price ?? car.Price) || 0).toLocaleString("en-IN")}
                    </p>
                    <Badge
                      variant="outline"
                      className="text-xs border-cars24-border text-cars24-text-muted"
                    >
                      Active
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="py-12 text-center border-cars24-border">
          <CardContent>
            <Truck className="h-12 w-12 mx-auto mb-4 text-cars24-text-muted opacity-30" />
            <h3 className="font-bold text-cars24-text-dark mb-2">No Listings Yet</h3>
            <p className="text-cars24-text-muted mb-4">
              You haven't listed any cars for sale.
            </p>
            <Link href="/sell" className="text-sm font-medium text-cars24-blue hover:underline">
              List Your First Car
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-cars24-blue border-r-transparent"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-black text-cars24-text-dark mb-2">Please Login</h2>
          <p className="text-cars24-text-muted mb-4">
            You need to be logged in to access your dashboard.
          </p>
          <Link href="/login" className="text-sm font-medium text-cars24-blue hover:underline">
            Login Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cars24-light">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-cars24-text-dark">
              My Dashboard
            </h1>
            <p className="text-cars24-text-muted">
              Welcome back, {user.name}
            </p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="flex items-center gap-2 border-cars24-border text-cars24-text-muted hover:text-red-600"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          <QuickAction
            icon={Wallet}
            label="Wallet"
            href="#"
            onClick={() => setActiveTab("wallet")}
            color="bg-blue-50 text-blue-600"
            active={activeTab === "wallet"}
          />
          <QuickAction
            icon={Gift}
            label="Referrals"
            href="#"
            onClick={() => setActiveTab("referrals")}
            color="bg-orange-50 text-orange-600"
            active={activeTab === "referrals"}
          />
          <QuickAction
            icon={Calendar}
            label="Appointments"
            href="#"
            onClick={() => setActiveTab("appointments")}
            color="bg-purple-50 text-purple-600"
            active={activeTab === "appointments"}
          />
          <QuickAction
            icon={Heart}
            label="Wishlist"
            href="#"
            onClick={() => setActiveTab("wishlist")}
            color="bg-rose-50 text-rose-600"
            active={activeTab === "wishlist"}
          />
          <QuickAction
            icon={Truck}
            label="Listings"
            href="#"
            onClick={() => setActiveTab("listings")}
            color="bg-amber-50 text-amber-600"
            active={activeTab === "listings"}
          />
          <QuickAction
            icon={IndianRupee}
            label="Loans"
            href="/loans"
            color="bg-purple-50 text-purple-600"
          />
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 mb-6 border-b border-cars24-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id === "listings") void refreshListings();
            }}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                activeTab === tab.id
                  ? "border-cars24-blue text-cars24-blue bg-blue-50/50"
                  : "border-transparent text-cars24-text-muted hover:text-cars24-blue hover:bg-cars24-light"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && renderOverview()}
        {activeTab === "wallet" && renderWallet()}
        {activeTab === "referrals" && renderReferrals()}
        {activeTab === "appointments" && renderAppointments()}
        {activeTab === "wishlist" && renderWishlist()}
        {activeTab === "listings" && renderListings()}
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  icon: any;
  color: string;
}) {
  return (
    <Card className={`border-cars24-border hover:shadow-cars24 transition-all`}>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-cars24-text-muted uppercase tracking-wider mb-1">
              {title}
            </p>
            <div className="text-2xl font-black text-cars24-text-dark">{value}</div>
          </div>
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function QuickAction({
  icon: Icon,
  label,
  href,
  onClick,
  color,
  active = false,
}: {
  icon: any;
  label: string;
  href: string;
  onClick?: () => void;
  color: string;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
        active
          ? "bg-cars24-blue text-white border-cars24-blue"
          : `bg-white border-cars24-border text-cars24-text-muted hover:border-cars24-blue hover:text-cars24-blue`
      }`}
    >
      <div className={`w-8 h-8 rounded flex items-center justify-center ${color}`}>
        <Icon className="h-4 w-4" />
      </div>
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}

function RewardItem({
  title,
  points,
  type,
  desc,
}: {
  title: string;
  points: string;
  type: "credit" | "debit";
  desc: string;
}) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border border-cars24-border bg-white">
      <div>
        <p className="text-sm font-medium text-cars24-text-dark">{title}</p>
        <p className="text-xs text-cars24-text-muted">{desc}</p>
      </div>
      <span
        className={`text-sm font-bold ${
          type === "credit" ? "text-emerald-600" : "text-rose-600"
        }`}
      >
        {points}
      </span>
    </div>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}

function Minus({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
    </svg>
  );
}
