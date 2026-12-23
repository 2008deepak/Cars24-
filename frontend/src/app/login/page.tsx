"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authAPI } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  User,
  Lock,
  Mail,
  ArrowRight,
  Car,
  IndianRupee,
  Shield,
  Truck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Car, title: "50K+ Verified Cars", desc: "Largest inventory of pre-owned cars" },
    { icon: Shield, title: "300-Point Inspection", desc: "Every car undergoes rigorous quality checks" },
    { icon: IndianRupee, title: "Best Price Guarantee", desc: "Transparent pricing with no hidden charges" },
    { icon: Truck, title: "Doorstep Delivery", desc: "Free delivery across 50+ cities" },
  ];

  return (
    <div className="min-h-screen bg-cars24-light">
      <div className="flex flex-col lg:flex-row h-screen">
        {/* Left Side - Brand */}
        <div className="hidden lg:flex lg:w-1/2 bg-cars24-blue-dark flex-col justify-between p-12">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-cars24-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-lg">C</span>
              </div>
              <span className="font-black text-2xl text-white tracking-tight">CARS24</span>
            </div>
            <h1 className="text-4xl font-black text-white mb-6 leading-tight">
              India's Most Trusted{" <br /> "}Pre-Owned Car Marketplace
            </h1>
            <p className="text-blue-100 text-lg mb-8 max-w-md">
              Join 10 lakh+ happy customers who bought and sold their cars with
              complete transparency and confidence.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cars24-orange/20 flex items-center justify-center">
                    <f.icon className="h-5 w-5 text-cars24-orange" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1">{f.title}</h4>
                    <p className="text-blue-200 text-xs">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-white/20 pt-8">
            <p className="text-blue-200 text-sm">
              © 2024 Cars24 Clone. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex lg:w-1/2 items-center justify-center p-8">
          <Card className="w-full max-w-md shadow-cars24-lg border-cars24-border">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-8 h-8 bg-cars24-blue rounded-lg flex items-center justify-center">
                  <span className="text-white font-black text-sm">C</span>
                </div>
                <span className="font-black text-lg text-cars24-blue tracking-tight">CARS24</span>
              </div>
              <CardTitle className="text-2xl font-black text-cars24-text-dark">Welcome Back</CardTitle>
              <CardDescription className="text-cars24-text-muted">
                Sign in to access your dashboard, wishlist, and referrals
              </CardDescription>
            </CardHeader>

            <CardContent>
              {error && (
                <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-100">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-cars24-text-dark">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cars24-text-muted" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-cars24-text-dark">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cars24-text-muted" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-cars24-blue text-white text-lg font-bold py-3 shadow-cars24 hover:bg-cars24-blue-dark transition-colors disabled:opacity-70"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </CardContent>

            <CardFooter className="border-t border-cars24-border bg-transparent pt-6">
              <p className="text-sm text-cars24-text-muted text-center">
                Don't have an account?{" "}
                <Link
                  href="/register"
                  className="text-cars24-blue font-medium hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </CardFooter>
          </Card>

          <div className="mt-8 text-center text-cars24-text-muted text-sm">
            <p>By signing in, you agree to our</p>
            <Link href="#" className="text-cars24-blue font-medium hover:underline ml-1">
              Terms of Service
            </Link>
            <span className="text-cars24-text-muted"> and </span>
            <Link href="#" className="text-cars24-blue font-medium hover:underline ml-1">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
