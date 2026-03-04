import * as fs from 'fs';
import * as path from "path";

const logPath = path.join(__dirname, "lsp.log");
const log = fs.createWriteStream(logPath, { flags: "a" });

export default {
    write: (message: object | unknown)=>{
        if(typeof message === "object"){
            log.write(JSON.stringify(message));
        }else {
            log.write(message);
        }
        log.write("\n");
    },
}