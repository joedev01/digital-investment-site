import "./globals.css";

export const metadata = {
  title: "WealthPoint | Grow Your Financial Future",
  description:
    "WealthPoint is your destination for smarter financial growth and investment management.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}