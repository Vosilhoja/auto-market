import "./globals.css";

import Header from "./_components/layout/Header";
import Footer from "./_components/layout/Footer";


export default function RootLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
    return (
        <div className="mx-auto max-w-550">
            <Header/>
            {children}
            <Footer/>
        </div>
    );
}
