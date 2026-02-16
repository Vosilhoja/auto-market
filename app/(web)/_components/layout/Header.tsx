"use client"
import Image from "next/image";
import Button from "../ui/Button";

export default function Header() {
  return (
    <header  className="sticky top-10 z-[999999999] bg-gray-800 text-white flex rounded-2xl my-10 justify-between px-10 py-7">
      <div className="flex items-center gap-5">
        <Image src="/logo.svg" alt="Logo" width={40} height={40} />
        <h2 className="text-[#ffffff] tracking-wider font-bold text-2xl">AutoMarket</h2>
      </div>
      <ul className="flex items-center gap-15">
        <li className="cursor-pointer text-xl font-bold tracking-widest">Home</li>
        <li className="cursor-pointer text-xl font-bold tracking-widest">Cars</li>
        <li className="cursor-pointer text-xl font-bold tracking-widest">Sell cars</li>
      </ul>
      <div className="flex items-center gap-10">
        <Button type={"primary"} loginOrNot={true}>Login</Button>
        <Button type={"secondary"} onClick={() => {}}>Sign up</Button>
      </div>
    </header>
  );
}
