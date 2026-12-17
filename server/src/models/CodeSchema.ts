import mongoose from "mongoose";

interface ICodeSchema {
    fullcode: {
        html: string,
        css: string,
        js: string,
    }
}
const CodeSchema = new mongoose.Schema<ICodeSchema>({
    fullcode: {
        html: String,
        css: String,
        js: String,
    },
});

export const Code = mongoose.model("Code", CodeSchema);
