import { Link } from "react-router-dom"
import { Button } from "./ui/button"

function Header() {
    return (
        <nav className="w-full h-[60px] p-3 bg-gray-900 text-white flex items-center justify-between">
            <Link to="/"><h2 className="font-bold select-none">WD Compiler</h2></Link>
            <ul className="flex gap-2">
                <li>
                    <Link to="/compiler"><Button className="cursor-pointer" variant="outline">Compiler</Button></Link>
                </li>
            </ul>
        </nav>
    )
}

export default Header
