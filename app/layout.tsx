import "./(web)/globals.css";
import StarrySky from "./(web)/_components/layout/StarrySky"


export default function RootLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="ru" className="bg-gray-950">
        <body>
        <div className="mx-auto max-w-550">
            <StarrySky />

            {children}
        </div>
        </body>
        </html>
    );
}
