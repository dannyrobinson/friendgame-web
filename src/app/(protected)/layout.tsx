import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const devBypass =
    process.env.NEXT_PUBLIC_DEV_MODE &&
    process.env.NEXT_PUBLIC_DEV_MODE.toLowerCase() === "true";

  if (devBypass) {
    return <>{children}</>;
  }

  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return <>{children}</>;
}

