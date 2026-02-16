import "../../(web)/globals.css";


export default function RootLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
    return (
        <div className="mx-auto max-w-550">
            {children}
        </div>
    );
}
