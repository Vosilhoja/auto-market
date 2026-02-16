"use client";

const brands = [
    "Mercedes Benz",
    "BMW",
    "Audi",
    "TRO",
    "Honda",
    "Hyundai",
    "Kia",
    "Wolkswagen",
    "Lexus",
    "Chevrolet",
];

export default function AffiliatedBrands() {
    return (
        <div className="w-full h-40 mb-20 overflow-hidden flex items-center">
            <ul className="flex items-center text-white text-4xl font-bold tracking-wider whitespace-nowrap animate-marquee">
                {[...brands, ...brands].map((b, i) => (
                    <li key={i} className="w-[300px] text-center shrink-0">
                        {b}
                    </li>
                ))}
            </ul>
        </div>
    );
}
