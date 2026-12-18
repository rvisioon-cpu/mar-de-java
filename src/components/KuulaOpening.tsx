"use client";

import { useEffect, useRef } from "react";
import { registerKuulaOpening } from "@/app/actions/analytics";

export default function KuulaOpening({ id, source }: { id: string; source: "catalog" | "unit" }) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current || !globalThis.crypto?.randomUUID) return;
    sent.current = true;
    void registerKuulaOpening(source, id, crypto.randomUUID()).catch(() => {});
  }, [id, source]);
  return null;
}
