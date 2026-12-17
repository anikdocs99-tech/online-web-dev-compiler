import CodeEditor from "../components/CodeEditor"
import HelperHeader from "../components/HelperHeader"
import RenderCode from "./RenderCode"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup
} from "../components/ui/resizable"
import { useParams } from "react-router-dom"
import { useEffect } from "react"
import axios from "axios"
import { handleErorr } from "../handleError"
import { useDispatch } from "react-redux"
import { updateFullcode } from "../redux/slices/CompilerSilce"



function Compiler() {
  const {urlId } = useParams()
  const dispatch = useDispatch()
  console.log(urlId)
  //  const html  = useSelector((state:Rootstate)=>state.compilerSlice.html)
   const loadCode = async()=>{
          try {
            const response = await axios.post("http://localhost:4000/compiler/load",{urlId:urlId})
            dispatch(updateFullcode(response.data.fullcode))
          } catch (error) {
            handleErorr(error)
          }
        }      
    useEffect(()=>{
       if(urlId){
       loadCode()       
       }
    },[urlId])
  return (
    <div className="h-[calc(100dvh-60px)]">
      <ResizablePanelGroup
        orientation="horizontal"
        className="h-full w-full border"
      >
        <ResizablePanel defaultSize="50%" className="min-w-[100px]" >
             <HelperHeader/>
            <CodeEditor/>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="50%" className="w-100vh  bg-white text-black">
          <RenderCode/>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

export default Compiler
