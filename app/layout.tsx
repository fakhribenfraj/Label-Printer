export const metadata = { title: "Étiquettes Converty" };

export type Children = {
  children: React.ReactNode;
};

export default function Root({ children }: Children) {
  return (
    <html lang="fr">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          margin: 0,
          color: "#1b1b1b",
        }}
      >
        <main>{children}</main>
      </body>
    </html>
  );
}
