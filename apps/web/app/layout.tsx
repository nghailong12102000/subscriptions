import "./globals.css";
import Providers from "./providers";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Subscriptions Dashboard",
  description: "Centralized subscription manager",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <header className="p-4 border-b flex items-center gap-4">
            <h1 className="font-semibold">Subscriptions</h1>
            <Button>Primary</Button>
          </header>
          <main className="p-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
