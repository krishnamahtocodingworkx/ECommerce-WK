import { STRINGS } from "@/utils/string";
import Link from "next/link";
import { BsCart2 } from "react-icons/bs";

export default function Header() {
    return (
        <header className="header">
            <h1>{STRINGS.STORE_HEADER}</h1>
            <Link href={"/cart"}><BsCart2 size={20} /></Link>
        </header>
    );
}
