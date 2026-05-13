import { ChaiShell } from "@/components/chai/ChaiShell";

export default function ChaiLayout({ children }: { children: React.ReactNode }) {
  return <ChaiShell>{children}</ChaiShell>;
}
