"use client"
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { SessionProvider } from "next-auth/react";

const layout = ({children}:Readonly<{
  children: React.ReactNode;
}>) => {
    return (
        <div>
           <SessionProvider>
            <Navbar />
            {children} 
            <Footer/>
           </SessionProvider>
        </div>
    );
};

export default layout;