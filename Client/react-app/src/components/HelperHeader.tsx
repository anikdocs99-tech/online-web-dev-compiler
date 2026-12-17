import { Button } from "./ui/button"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select"
import { useSelector, useDispatch } from "react-redux"
import { updateCurrentLanguage, type initialStateType } from "../redux/slices/CompilerSilce"
import type { Rootstate } from "../redux/store"
import { Share2,Save, Copy } from "lucide-react"
import { handleErorr } from "../handleError"
import axios from "axios"
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog"
import { Input } from "./ui/input"


function HelperHeader() {
     const fullcode = useSelector((state: Rootstate) => state.compilerSlice.fullcode)
     const navigate = useNavigate();
     const handSaveCode = async ()=>{
        try {
          const response =  await axios.post("http://localhost:4000/compiler/save",{fullcode:fullcode});
          console.log(response.data)
          const urlId = response.data?.url;
           navigate(`/compiler/${urlId}`);
        } catch (error) {
            handleErorr(error)
        }
     }
     const shareUrl = window.location.href;
  

          const handleCopy = async () => {
            try {
              await navigator.clipboard.writeText(shareUrl);
              alert("Copied to clipboard!");
            } catch (error) {
              console.error("Failed to copy:", error);
            }
          };

    let dispatch = useDispatch()
    let defaultlanguage = useSelector((state: Rootstate) => state.compilerSlice.currentLanguage)
    return (
        <div className="flex justify-between h-[50px] bg-black text-white p-2 border-yellow-500 items-center">
            <div className="_btn_container flex gap-2">
                <Button className="cursor-pointer" variant="success" onClick={handSaveCode} ><Save />Save</Button>
        
                            <Dialog >
                                <DialogTrigger className="flex items-center gap-1 cursor-pointer"><Share2/>Share</DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Share Code with friends</DialogTitle>
                                    <DialogDescription className="flex items-center justify-between">
                                      <Input/> <Button onClick={handleCopy} className="cursor-pointer"><Copy /></Button>
                                    </DialogDescription>
                                  </DialogHeader>
                                </DialogContent>
                              </Dialog>
            
            </div>
            <div className="flex items-center">
                language:
                <Select defaultValue={defaultlanguage} onValueChange=
                     {(value) => {
                        if(value!=null){
                              dispatch(updateCurrentLanguage(value as initialStateType['currentLanguage']))
                        }
                    }
                    }>
                    <SelectTrigger className="w-[120px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="html">HTML</SelectItem>
                        <SelectItem value="css">CSS</SelectItem>
                        <SelectItem value="js">JS</SelectItem>
                    </SelectContent>
                </Select>
            </div>


        </div>
    )
}

export default HelperHeader
