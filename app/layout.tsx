import "./globals.css";

export const metadata = { title: "Étiquettes Converty" };

export type Children = {
  children: React.ReactNode;
};

import SidebarDrawer from "../components/ConditionalSidebar";

export default function Root({ children }: Children) {
  return (
    <html lang="fr">
      <body className="bg-background text-foreground antialiased">
        <div className="flex h-screen overflow-hidden lg:flex-row">
          <SidebarDrawer className="z-40" />
          <main className="flex-1 overflow-y-auto p-4">{children}</main>
        </div>
      </body>
    </html>
  );
}
