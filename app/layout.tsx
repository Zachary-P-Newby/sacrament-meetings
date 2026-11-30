import type { Metadata } from "next";
import { Barlow} from "next/font/google";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { Suspense } from "react";


const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: "400"
});

export const metadata: Metadata = {
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s - Sacrament Meeting"
  },
  description: "Sacrament Meeting Planner app",
  metadataBase: new URL('https://sacrament-meetings-inky.vercel.app/'),
  openGraph: {
      title: "Sacrament Meeting Planner",
      description: "Web app for planning sacrament meetings.",
      images: "/opengraph-image.png",
    }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable}  h-full antialiased`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="min-h-full flex flex-col font-barlow">
        <Suspense>
          <Header/>
        <div className="flex flex-col flex-1 items-center justify-start bg-background font-barlow dark:bg-background">
          {children}
        </div>
        
        <Footer/>
        </Suspense>


        </body>
    </html>
  );
}
