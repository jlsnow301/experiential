"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Page() {
  const router = useRouter();

  // Extra basic auth functionality
  const isLoggedIn = false;

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/chat");
    } else {
      router.push("/login");
    }
  }, [isLoggedIn]);

  return <div />;
}
