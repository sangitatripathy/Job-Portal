import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Loading from "./loading";
import CommonLayout from "@/components/common-layout";
import { Suspense } from "react";
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html>
        <body>
          <Suspense fallback={<Loading />}>
            <CommonLayout>{children}</CommonLayout>
          </Suspense>
        </body>
      </html>
    </ClerkProvider>
  );
}
