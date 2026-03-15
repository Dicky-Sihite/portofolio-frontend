import Navbar from "@/app/components/Navbar"
import "./public.css"

import { Syne, DM_Sans } from "next/font/google"

const syne = Syne({
  subsets: ["latin"],
  weight: ["400","500","600","700","800"]
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300","400","500"]
})

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={dmSans.className}>
        <Navbar />
        {children}
      </body>
    </html>
  )
}