"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import "./globals.css";
import ReduxProvider from "@/store/provider";







export default function RootLayout({children}) {

 

  
  return (
    <html lang="en">
      <body> <ReduxProvider>{children}</ReduxProvider></body>
    </html>
  );
}

