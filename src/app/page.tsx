"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RouterPage() {
  const router = useRouter();

  // Extra basic auth functionality
  const isLoggedIn = false;

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/company");
    } else {
      router.push("/login");
    }
  }, [isLoggedIn]);

  return <div />;
}
