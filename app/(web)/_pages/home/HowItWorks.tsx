import SearchIconCard from "@/public/icons/search-icon-card.svg";
import MassegeSquareIconCard from "@/public/icons/message-square-icon-card.svg";
import WalletIconCard from "@/public/icons/wallet-icon-card.svg";
import Image from "next/image";

export default function HowItWorks() {
    return (
        <div className="w-full min-h-250 text-white bg-gray-800 rounded-2xl my-20 p-15 flex flex-col justify-between">
            <h1 className="text-6xl text-center font-bold">How it works?</h1>
            <div className="flex w-full justify-between items-center gap-10">
                <div className="after:bg-gray-900 card w-full h-190 z-10 flex-col gap-10">
                    <Image src={SearchIconCard} alt={"Search Icon Card"} className="w-35"/>
                    <h3 className="text-5xl font-bold"> Search </h3>
                    <p className="h-70 text-2xl font-medium tracking-widest text-center leading-10">
                        Find your dream car from a wide selection of trusted vehicles — compare makes, models, years,
                        and prices in one place, explore detailed specifications, view high-quality photos, and choose
                        the perfect car that fits your lifestyle and budget.
                    </p>
                </div>
                <div className="after:bg-gray-900 card w-full h-190 z-10 flex-col gap-10">
                    <Image src={MassegeSquareIconCard} alt={"Search Icon Card"} className="w-35"/>
                    <h3 className="text-5xl font-bold"> Communication </h3>
                    <p className="h-70 text-2xl font-medium tracking-widest text-center leading-10">
                        Contact sellers directly to receive fast, honest responses to every question, clarify details
                        instantly, and move forward confidently without confusion or wasted time delays.
                    </p>
                </div>
                <div className="after:bg-gray-900 card w-full h-190 z-10 flex-col gap-10">
                    <Image src={WalletIconCard} alt={"Search Icon Card"} className="w-35"/>
                    <h3 className="text-5xl font-bold"> Purchase </h3>
                    <p className="h-70 text-2xl font-medium tracking-widest text-center leading-10">
                        Buy the car that suits you best in a safe, reliable, and hassle-free way, with full
                        transparency, trusted sellers, and complete confidence at every step.
                    </p>
                </div>
            </div>
        </div>
    );
};