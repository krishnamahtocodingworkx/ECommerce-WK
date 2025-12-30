import { STRINGS } from "@/utils/string";
import { BsCart2 } from "react-icons/bs";

export default function Header() {
    return (
        <header className="header">
            <h1>{STRINGS.STORE_HEADER}</h1>
            <BsCart2 size={20} />
        </header>
    );
}
