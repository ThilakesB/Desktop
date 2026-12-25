import fs from "node:fs"
import {createHash} from "node:crypto"
const read = file => fs.readFileSync(file,"utf8")
const jsFiles = fs.readdirSync("dist/assets").filter(x=>x.endsWith(".js"))
if (jsFiles.length !== 1) throw Error("Expected one Vite JS entry")
const js = read("dist/assets/"+jsFiles[0]).replaceAll("</script","<\\/script").replace(/\r\n?/g,"\n")
const hash = createHash("sha256").update(js).digest("base64")
const policy = "default-src 'none'; script-src 'sha256-"+hash+"'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; object-src 'none'; form-action 'none'"
const version = createHash("sha256").update(read("docs/theme.css")).digest("hex").slice(0,12)
const page = read("index.html").replace("<meta charset=\"UTF-8\">", '<meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="'+policy+'">')
  .replaceAll("./docs/","./")
  .replace('<script type="module" src="./main.tsx"></script>',()=>'<script type="module">'+js+'</script>')
if (page.includes("main.tsx")) throw Error("Uncompiled entry")
fs.writeFileSync("docs/index.html",page.replace("./theme.css", "./theme.css?v="+version))
const css = read("docs/theme.css").replace(/\.\/(mobile|desktop)\.webp/g,(_,name)=>"data:image/webp;base64,"+fs.readFileSync("docs/"+name+".webp").toString("base64"))
fs.writeFileSync("Portfolio.html",page.replace(/<link rel="preload"[^>]+>/g,"").replace('<link rel="stylesheet" href="./theme.css">',()=>"<style>"+css+"</style>"))
