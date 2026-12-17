import type { Request, Response } from "express"
import { Code } from "../models/CodeSchema.js"

export const saveCode  = async(req:Request ,res:Response)=>{
    const {fullcode} = req.body
    try {
        const newCode = await Code.create({
            fullcode:fullcode
        })
        return res.status(201).send({url:newCode._id,status:"saved!"});
    } catch (error) {
        res.status(500).send({message:"Error saving code", error})
    }
}

export const loadCode = async(req:Request,res:Response)=>{
    const {urlId} = req.body
    try {
        const exisitngCode = await Code.findById(urlId)
        if(!exisitngCode){
            return res.status(404).send({message:"code not found"})
        }
        else{
            return res.status(200).send({
                fullcode:exisitngCode.fullcode
            })
        }        
    } catch (error) {
        res.status(500).send({message:"Error Loading code", error})
    }
}