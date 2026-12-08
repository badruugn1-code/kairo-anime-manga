import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"NOIR Poker Club — Free Texas Hold’em",description:"A premium free-to-play Texas Hold’em practice room. Learn poker, sharpen your strategy, and play with free practice chips.",applicationName:"NOIR Poker Club",metadataBase:new URL("https://badruugn1-code.github.io/kairo-anime-manga/"),openGraph:{title:"NOIR Poker Club",description:"Play the hand. Own the moment.",siteName:"NOIR Poker Club",type:"website"}};
export const viewport: Viewport={width:"device-width",initialScale:1,themeColor:"#090e0c"};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="mn"><body>{children}</body></html>}