import "./globals.css";

export const metadata = { title: "Nomes" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex items-center justify-center bg-white">
        {children}
      </body>
    </html>
  );
}
