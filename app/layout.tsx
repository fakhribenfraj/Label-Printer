import "./globals.css";

export const metadata = { title: "Étiquettes Converty" };

export type Children = {
  children: React.ReactNode;
};

import { DrawerProvider } from "../components/DrawerProvider";
import SidebarDrawer from "../components/ConditionalSidebar";
import ShellHeader from "../components/ShellHeader";

export default function Root({ children }: Children) {
  return (
    <html lang="fr">
      <body className="bg-background text-foreground antialiased">
        <DrawerProvider>
          <ShellHeader />
          <div className="flex h-screen overflow-hidden lg:flex-row pt-16">
            <SidebarDrawer className="z-40" />
            <main className="flex-1 overflow-y-auto p-4">{children}</main>
          </div>
        </DrawerProvider>
      </body>
    </html>
  );
}
