import "./globals.css";

export const metadata = { title: "Nomes" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen items-center justify-center bg-white">
        {children}
      </body>
    </html>
  );
}
