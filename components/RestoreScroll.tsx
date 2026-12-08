"use client";

import { useEffect } from "react";
import { restoreIfRequested } from "@/lib/scroll";

export default function RestoreScroll() {
  useEffect(restoreIfRequested, []);
  return null;
}
