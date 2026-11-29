import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata:Metadata={title:"DayWise — Everyday tools, all in one place",description:"Free everyday calculators, converters, notes and planning tools.",applicationName:"DayWise",manifest:"/manifest.webmanifest"};
export const viewport:Viewport={themeColor:"#164e49",width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}