import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import NavBar from "./home/navbar";
import Image from "next/image";

export default function Header() {
  return (
    <header className=" text-yellow-50  border-b-yellow-50 border-b ">
      <div className="flex items-center justify-between py-1 px-24  max-w-[1250px] mx-auto">
      <div className="flex gap-6 items-center">
        <Bars3Icon className="h-10 w-10 text-yellow-50" />
        <MagnifyingGlassIcon className="h-9 w-9 text-yellow-50" />
        <div>
          <Image
            src={"/minimal-logo.svg"}
            alt="company logo"
            width={80}
            height={90}
          />
        </div>
      </div>
      <NavBar />
      <div className="flex gap-6 items-center">
        <div className="p-4">
          <Link href={"/shop"} className="cursor-pointer">
            <p className={`font-extrabold text-xl uppercase`}>SHOP</p>
          </Link>
        </div>
        <div>
          <ArrowPathIcon className="h-8 w-8" />
        </div>
        <div className="p-4">
          <Link href={"/mailing-list"} className="cursor-pointer">
            <p className={`font-extrabold text-xl uppercase`}>Mailing List</p>
          </Link>
        </div>
        <div></div>
      </div>
      </div>
      
    </header>
  );
}
