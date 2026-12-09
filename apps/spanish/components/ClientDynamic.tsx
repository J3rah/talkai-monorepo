"use client";

// Next.js 15 only allows `dynamic(..., { ssr: false })` inside Client Components.
// Server pages import these client-only wrappers instead of calling `dynamic` themselves.
import dynamic from "next/dynamic";

export const Chat = dynamic(() => import("@/components/Chat"), { ssr: false });
export const TrialChat = dynamic(() => import("@/components/TrialChat"), { ssr: false });
export const AuthAwareButtons = dynamic(() => import("@/components/AuthAwareButtons"), { ssr: false });
export const AuthenticatedLanding = dynamic(() => import("@/components/AuthenticatedLanding"), { ssr: false });
export const LandingPage = dynamic(() => import("@/components/LandingPage"), { ssr: false });
export const SessionsContent = dynamic(() => import("@/components/SessionsContent"), { ssr: false });
export const TestSessionsContent = dynamic(() => import("@/components/TestSessionsContent"), { ssr: false });
