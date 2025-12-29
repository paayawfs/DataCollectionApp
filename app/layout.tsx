import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Food Image Collector",
    description: "Upload and collect food images for ML",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">{children}</body>
        </html>
    );
}
