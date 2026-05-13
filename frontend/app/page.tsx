"use client"
import {useState} from "react";

export default function Home(){
 const [role,setRole]=useState("后端开发");
 const [answer,setAnswer]=useState("");
 const [result,setResult]=useState("");

 async function send(){
   const res=await fetch("http://127.0.0.1:8000/interview",{
     method:"POST",
     headers:{"Content-Type":"application/json"},
     body:JSON.stringify({role,answer})
   });
   const data=await res.json();
   setResult(data.result);
 }

 return (
 <main style={{padding:40,fontFamily:"Arial"}}>
   <h1>AI 面试官 MVP</h1>
   <input value={role} onChange={e=>setRole(e.target.value)} style={{width:"300px"}} />
   <br/><br/>
   <textarea rows={8} cols={80} value={answer} onChange={e=>setAnswer(e.target.value)} />
   <br/><br/>
   <button onClick={send}>开始 / 提交</button>
   <pre style={{whiteSpace:"pre-wrap",marginTop:20}}>{result}</pre>
 </main>
 )
}
