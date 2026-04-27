import "./globals.css";

export const metadata = {
  title: "Bull Reefer | Container Division",
  description: "Refrigerated transportation solutions, generators, and reefer containers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
