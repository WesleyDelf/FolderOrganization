export const metadata = {
  title: "Tournament Manager",
  description: "Sistema de automação e gerenciamento de torneios",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}