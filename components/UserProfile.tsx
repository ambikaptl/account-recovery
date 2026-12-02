"use client";

import { useEffect } from "react";
import { psApiOrigin } from "@/lib/sso";

export function UserProfile() {
  useEffect(() => {
    fetch(`${psApiOrigin(window.location.href)}/api/profile?accts=false`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`Profile API returned ${res.status}`))))
      .then((profile) => console.log("profile", profile))
      .catch((e: Error) => console.warn(e.message));
  }, []);
  return null;
}
