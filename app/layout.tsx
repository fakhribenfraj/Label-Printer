import "./globals.css";

export const metadata = { title: "Étiquettes Converty" };

export type Children = {
  children: React.ReactNode;
};

export default function Root({ children }: Children) {
  return (
    <html lang="fr">
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
