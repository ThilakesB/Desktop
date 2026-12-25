import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const read=p=>fs.readFileSync(p,'utf8')
const page=read('docs/index.html'),css=read('docs/theme.css'),offline=read('Portfolio.html')
const source=read('components/coquette-desktop-portfolio/coquette-desktop-portfolio.tsx')
for(const html of [page,offline]){
 const code=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace(/\r\n?/g,'\n')
 assert(html.includes("sha256-"+createHash('sha256').update(code).digest('base64')))
 assert(!html.includes('main.tsx'))
 assert(!html.includes('halftone.png'))
 assert(html.includes('name="viewport"'))
 assert(html.includes('lang="en"'))
 assert(!/#(f4b6cb|7d1d45|ffe4ec|ff5c9a|e0457b|f9c6d8|c81d56|e27fa3|b0305e|fff500)/i.test(html))
}
for(const variant of ['desktop','mobile']){
 const filename=variant+'.webp',buf=fs.readFileSync('docs/'+filename)
 assert.equal(buf.toString('ascii',8,12),'WEBP')
 assert(buf.length<(variant==='desktop'?500000:200000))
 assert(css.includes(filename)&&page.includes(filename))
 assert(offline.includes(buf.toString('base64')))
}
assert(!/dangerouslySetInnerHTML|\.innerHTML\s*=|\beval\(|document\.write\(|\bfetch\(/.test(source))
assert(source.split('\n').filter(l=>l.includes('target="_blank"')).every(l=>l.includes('noopener noreferrer')))
assert(source.includes('prefers-reduced-motion'))
assert(css.includes('focus-visible'))
assert(css.includes('max-width: 767px'))
assert(!page.includes('data:image/webp'))
console.log('PASS: document metadata, palette, CSP hashes, source checks, keyboard styles, image size budgets, preload paths and offline parity')
