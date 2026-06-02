import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Rajpurohit Sweets | Authentic Kaju Delicacies',
  description: 'Experience the royal taste of handcrafted Kaju sweets by Moolsingh Rajpurohit in Ahmedabad, Gujarat. Indulge in premium kaju katli, kaju roll, and more, plated with silver.',
  keywords: ["Rajpurohit Sweets, Kaju Katli, Kaju Roll, Kaju Kasata, Kaju Baite, Kaju Kamal, Kaju Apple, Indian Sweets, Mithai, Ahmedabad, Gujarat, Moolsingh Rajpurohit, traditional sweets, silver plated sweets"],
  openGraph: {
    "title": "Rajpurohit Sweets | Authentic Kaju Delicacies",
    "description": "Experience the royal taste of handcrafted Kaju sweets by Moolsingh Rajpurohit in Ahmedabad, Gujarat. Indulge in premium kaju katli, kaju roll, and more, plated with silver.",
    "url": "https://rajpurohitsweets.com",
    "siteName": "Rajpurohit Sweets",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/top-view-from-afar-sweets-cake-with-citrus-fruits-chocolate-bowls-chocolate-cream-yellow-candies-chocolate-slices-limes_140725-111988.jpg",
        "alt": "Platter of Kaju Katli and other sweets"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Rajpurohit Sweets | Authentic Kaju Delicacies",
    "description": "Experience the royal taste of handcrafted Kaju sweets by Moolsingh Rajpurohit in Ahmedabad, Gujarat. Indulge in premium kaju katli, kaju roll, and more, plated with silver.",
    "images": [
      "http://img.b2bpic.net/free-photo/top-view-from-afar-sweets-cake-with-citrus-fruits-chocolate-bowls-chocolate-cream-yellow-candies-chocolate-slices-limes_140725-111988.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
