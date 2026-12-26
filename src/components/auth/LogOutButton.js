"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Spinner, toast } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";

export default function LogOutButton() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleLogOut() {
    setError("");
    setIsPending(true);

    const message = await getAuthError(authClient.signOut());
    if (message) {
      setError(message);
      setIsPending(false);
      return;
    }

    toast.success("You are logged out.");
    router.replace("/login");
    router.refresh();
  }

  return (
    <>
      <Button variant="secondary" isPending={isPending} onPress={handleLogOut}>
        {isPending && <Spinner color="current" size="sm" />}
        Log out
      </Button>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </>
  );
}
