import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
export const metadata: Metadata = { title: "Bird Rock Group | Industrial Real Estate", description: "Industrial development, value-add acquisitions and strategic land investments." };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><Nav/><main>{children}</main><Footer/></body></html>}