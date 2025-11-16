import React from "react";
import LiquidChrome from "../components/reactBits/LiquidChrome.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Label } from "@/components/ui/label.jsx";
import Lanyard from "../components/reactBits/Lanyard.jsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.jsx";

function LoginPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: integrate auth logic
  };

  return (
    <div className="relative min-h-dvh w-full flex items-center justify-center px-4 overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <LiquidChrome baseColor={[0.1, 0.1, 0.12]} speed={0.55} amplitude={0.22} interactive={false} />
      </div>

      {/* Login Card */}
      <Card className="relative z-10 w-full max-w-sm bg-black/35 backdrop-blur-xl border-white/20 text-white shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Sign in</CardTitle>
          <CardDescription className="text-white/70">
            Use your account to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="ComingSoon" className="text-xs text-white/70 hover:text-white underline-offset-4 hover:underline">
                  Forgot?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <Button type="submit" className="w-full bg-white text-black hover:bg-white/90">
              Sign in
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-sm text-white/70">
            Don&apos;t have an account?{" "}
            <a href="/signup" className="underline hover:text-white">
              Sign up
            </a>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default LoginPage;
