import { getHumeAccessToken } from "@/utils/getHumeAccessToken";
import { SessionsContent } from "@/components/ClientDynamic";
import React from "react";
import AutoReload from "@/components/AutoReload";

export default async function SessionsPage(
  props: {
    searchParams: Promise<{ trial?: string; trial_bypass?: string }>;
  }
) {
  const searchParams = await props.searchParams;
  const isTrialMode = searchParams.trial === 'true' || searchParams.trial_bypass === 'true';

  // Always try to get access token
  let accessToken: string | null = null;
  try {
    accessToken = await getHumeAccessToken();
  } catch (error) {
    console.error('Error getting access token:', error);
  }

  return (
    <>
      <AutoReload />
      <SessionsContent 
        isTrialMode={isTrialMode} 
        accessToken={accessToken} 
      />
    </>
  );
} 