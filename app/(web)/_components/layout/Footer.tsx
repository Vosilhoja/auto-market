import Image from "next/image";

import FacebookIcon from "@/public/icons/facebook.svg";
import TwitterIcon from "@/public/icons/twitter.svg";
import InstagramIcon from "@/public/icons/instagram.svg";
import LinkedinIcon from "@/public/icons/linkedin.svg";


export default function Footer() {
    return (
        <div className="bg-gray-800 text-white p-15 rounded-2xl flex flex-col gap-10 mb-20">
            <div className="flex justify-between gap-100">
                <div className="flex flex-col max-w-150 gap-4">
                    <div className="flex items-center gap-5">
                        <Image src="/logo.svg" alt="Logo" width={40} height={40}/>
                        <h2 className="text-[#ffffff] tracking-wider font-bold text-2xl">AutoMarket</h2>
                    </div>
                    <p className="leading-6 text-xl font-medium text-justify">
                        AutoMarket is a leading online platform for buying and selling cars. We offer a wide selection
                        of vehicles, competitive prices, and a user-friendly interface to help you find your dream car
                        with ease.
                    </p>
                    <div className="flex gap-10">
                        <Image src={FacebookIcon} alt="Facebook Icon" width={25} height={25} className="cursor-pointer hover:scale-120 transition-all durantiom-1000 "/>
                        <Image src={TwitterIcon} alt="Twitter Icon" width={25} height={25} className="cursor-pointer hover:scale-120 transition-all durantiom-1000 "/>
                        <Image src={InstagramIcon} alt="Instagram Icon" width={25} height={25} className="cursor-pointer hover:scale-120 transition-all durantiom-1000"/>
                        <Image src={LinkedinIcon} alt="Linkedin Icon" width={25} height={25} className="cursor-pointer hover:scale-120 transition-all durantiom-1000 "/>
                    </div>
                </div>
                <div className="flex justify-between w-full">
                    <ul className="flex flex-col gap-4">
                        <li className="font-bold text-2xl">Company</li>
                        <li className="font-normal text-xl cursor-pointer">About Us</li>
                        <li className="font-normal text-xl cursor-pointer">Career</li>
                        <li className="font-normal text-xl cursor-pointer">Press</li>
                    </ul>
                    <ul className="flex flex-col gap-4">
                        <li className="font-bold text-2xl">Help</li>
                        <li className="font-normal text-xl cursor-pointer">Frequently Asked Questions</li>
                        <li className="font-normal text-xl cursor-pointer">Communication</li>
                        <li className="font-normal text-xl cursor-pointer">Manuals</li>
                    </ul>
                    <ul className="flex flex-col gap-4">
                        <li className="font-bold text-2xl">Legal</li>
                        <li className="font-normal text-xl cursor-pointer">Privacy Policy</li>
                        <li className="font-normal text-xl cursor-pointer">Terms of Service</li>
                        <li className="font-normal text-xl cursor-pointer">Cookie policy</li>
                    </ul>
                </div>
            </div>
            <p className="text-center text-xl">© 2026 VitaSoft Cars. All rights reserved.</p>
        </div>
    );
};

