import "./globals.css";
import { ResourceProvider } from "../context/ResourceContext";

export const metadata = {
  title: "EquiResource",
  description: "Public Resource Allocation System"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ResourceProvider>
          {children}
        </ResourceProvider>
      </body>
    </html>
  );
}