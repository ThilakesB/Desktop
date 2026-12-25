import "./studio.css"
import * as React from "react"
import { createRoot } from "react-dom/client"
import Desktop from "./components/coquette-desktop-portfolio/coquette-desktop-portfolio"

createRoot(document.getElementById("root")!).render(
  <Desktop name="Thilakeswaran B" eyebrow="Hello, I’m" headline="Thilak" wallpaper="dots" contactIcon={{x:68,y:79}} aboutIcon={{x:12,y:32}}
    email={import.meta.env.VITE_CONTACT_EMAIL || ""}
    links={[{label:"GitHub",url:"https://github.com/ThilakesB"}]}
    about={{title:"Hi, I’m Thilak",paragraphs:[
      "I study Computer Science and Engineering at Gnanamani College of Technology in Namakkal, Tamil Nadu. I graduate in 2027.",
      "I build web apps and explore cybersecurity. Open a folder to see my work."
    ]}}
    availability="Open to internships and entry-level roles"
    skills={["React","FastAPI","PostgreSQL","Java","Python","Docker","Wazuh"]}
    now={["Exploring SOC automation","Building full-stack applications"]}
    faq={[{q:"What roles interest you?",a:"Full-stack development and security operations."}]}
    folders={[
      {id:"web",label:"Full stack",style:"blush",x:17,y:62,projects:[
        {name:"Textile ERP",description:"Tracks purchase requests, vendor quotes and incoming stock for garment exports.",tags:["React","FastAPI","PostgreSQL"]},
        {name:"Dayflow HRMS",description:"A human resources app with Firebase authentication.",tags:["React","FastAPI"]}]},
      {id:"soc",label:"Security",style:"noir",x:79,y:21,projects:[
        {name:"SOC Automation",description:"Connects Wazuh alerts to automated workflows using n8n and FastAPI.",tags:["Wazuh","Docker","n8n"]}]},
      {id:"ai",label:"AI projects",style:"ribbon",x:33,y:21,projects:[
        {name:"Bank of Librio",description:"Retrieves relevant document passages to answer questions with Gemini.",tags:["RAG","FastAPI","Gemini"]}]},
      {id:"tools",label:"Tools",style:"bows",x:85,y:56,projects:[
        {name:"Flux-ID",description:"A web tool for working with QR codes.",tags:["Firebase"]}]}
    ]}
  />
)
