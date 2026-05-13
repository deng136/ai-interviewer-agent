from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()
client=OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

app=FastAPI()
app.add_middleware(CORSMiddleware,allow_origins=["*"],allow_methods=["*"],allow_headers=["*"])

class Req(BaseModel):
    role:str
    answer:str=""

@app.post("/interview")
def interview(req:Req):
    prompt=f"""你是资深{req.role}技术面试官。
如果answer为空，提出第一道面试题。
否则评分(10分)、点评，并继续追问。
回答:{req.answer}
"""
    r=client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role":"user","content":prompt}]
    )
    return {"result":r.choices[0].message.content}
