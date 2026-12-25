import fs from "node:fs"
const read = path => fs.readFileSync("dist/" + path, "utf8")
const html = read("index.html")
  .replace(/<link rel="stylesheet"[^>]+href="\.\/([^"]+)"[^>]*>/, (_, path) => "<style>" + read(path) + "</style>")
  .replace(/<script[^>]+src="\.\/([^"]+)"[^>]*><\/script>/, (_, path) =>
    '<script type="module">' + read(path).replaceAll("</script", "<\\/script") + "\n</script>")
if (html.includes("./assets/") || !html.includes(".studio")) throw Error("Incomplete offline build")
fs.writeFileSync("Portfolio.html", html)
