import { useSelector } from "react-redux"
import type { Rootstate } from "../redux/store"
function RenderCode() {
    const fullcode = useSelector((state: Rootstate) => state.compilerSlice.fullcode)

    const combinedCode = `<html lang="en"><style>${fullcode.css}</style><body>${fullcode.html}<body/><script>${fullcode.js}</script></html>`
    const iframeCode = `data:text/html;charset=utf-8,${encodeURIComponent(combinedCode)}`;
    return (
        <div className="h-full">
            <iframe  src={iframeCode} className="bg-white text-black w-full h-full flex items-center justify-center"/>
        </div>
    )
}

export default RenderCode
