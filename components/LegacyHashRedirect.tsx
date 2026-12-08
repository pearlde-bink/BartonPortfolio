"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const match = window.location.hash.match(/^#project\/([\w-]+)$/);
    if (match) router.replace(`/projects/${match[1]}`);
  }, [router]);
  return null;
}
