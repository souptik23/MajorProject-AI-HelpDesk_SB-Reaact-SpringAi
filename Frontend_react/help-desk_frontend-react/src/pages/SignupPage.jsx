import React from "react";
import LiquidChrome from "../components/reactBits/LiquidChrome.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Label } from "@/components/ui/label.jsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.jsx";
import { useNavigate } from "react-router";

function SignupPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: integrate signup logic
  };

  const handleGoogleSignup = () => {
    // TODO: replace with your backend OAuth URL
    window.location.href = "/auth/google";
  };

  const handleGithubSignup = () => {
    // TODO: replace with your backend OAuth URL
    window.location.href = "/auth/github";
  };

  return (
    <div className="relative min-h-dvh w-full flex items-center justify-center px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <LiquidChrome
          baseColor={[0.1, 0.1, 0.12]}
          speed={0.55}
          amplitude={0.22}
          interactive={false}
        />
      </div>

      {/* Signup Card */}
      <Card className="relative z-10 w-full max-w-sm bg-black/35 backdrop-blur-xl border-white/20 text-white shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Create account</CardTitle>
          <CardDescription className="text-white/70">
            Start your Help Desk journey.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Email signup form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Your name"
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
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
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-white text-black hover:bg-white/90"
            >
              Create account
            </Button>
          </form>

          {/* Separator */}
          <div className="flex items-center gap-3 text-xs text-white/60">
            <div className="h-px flex-1 bg-white/20" />
            or continue with OAuth
            <div className="h-px flex-1 bg-white/20" />
          </div>

          {/* OAuth */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              type="button"
              onClick={handleGoogleSignup}
              className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center gap-2"
              aria-label="Sign up with Google"
            >
              {/* Google logo (color) */}
              <span>Sign up with </span>
              <svg
                className="h-5 w-5"
                viewBox="0 0 533.5 544.3"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path fill="#4285F4" d="M533.5 278.4c0-17.4-1.6-34.1-4.7-50.3H272v95.2h147.4c-6.4 34.7-26 64-55.4 83.6v69.4h89.6c52.6-48.5 79.9-120 79.9-197.9z"/>
                <path fill="#34A853" d="M272 544.3c73.9 0 135.8-24.4 181.1-66.3l-89.6-69.4c-24.9 16.7-56.7 26.7-91.5 26.7-70.4 0-130-47.5-151.3-111.1H29.7v69.8C74.8 492.3 167.6 544.3 272 544.3z"/>
                <path fill="#FBBC05" d="M120.7 324.3c-10.7-31.8-10.7-66 0-97.8v-69.8H29.7C-9.9 205.8-9.9 338.5 29.7 392.3l91-68z"/>
                <path fill="#EA4335" d="M272 107.7c39.9-.6 78.4 14.8 107.7 41.9l80.5-80.5C404.8 26.6 340.6 0 272 0 167.6 0 74.8 52 29.7 151.7l91 68C142 155.2 201.6 107.7 272 107.7z"/>
              </svg>
            </Button>
            <Button
              type="button"
              onClick={handleGithubSignup}
              className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center gap-2"
              aria-label="Sign up with GitHub"
            >
              {/* GitHub logo (monochrome for dark bg) */}
              <span>Sign up with </span>
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.799 8.205 11.387.6.111.82-.261.82-.578 0-.285-.011-1.04-.017-2.04-3.338.726-4.042-1.611-4.042-1.611-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.73.083-.73 1.205.085 1.84 1.238 1.84 1.238 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.762-1.605-2.665-.304-5.467-1.332-5.467-5.932 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.984-.399 3.003-.404 1.019.005 2.047.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.625-5.479 5.921.43.371.823 1.102.823 2.222 0 1.604-.015 2.896-.015 3.289 0 .319.218.694.825.576C20.565 21.796 24 17.298 24 12c0-6.63-5.373-12-12-12z"/>
              </svg>
            </Button>
          </div>
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-sm text-white/70">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="underline hover:text-white"
            >
              Sign in
            </button>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default SignupPage;
