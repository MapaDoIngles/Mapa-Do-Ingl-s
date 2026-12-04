// Server-only verifier. Shared activation codes do not identify individual buyers.
const keyDigest="63f5116016d28ac9993999a00fa997ef3f5b3cb41a38ab3d2ad7cfd719a942f1";
const enc=new TextEncoder();
const hex=(b:ArrayBuffer)=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,"0")).join("");
async function digest(value:string){return hex(await crypto.subtle.digest("SHA-256",enc.encode(value)));}
function equal(a:string,b:string){if(a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;}
export async function validFluencyKey(value:string){const configured=process.env["FLUENCY_ACCESS_KEY"];return equal(await digest(value),configured?await digest(configured):keyDigest);}
async function signature(expiry:string){
  const secret=process.env["FLUENCY_SESSION_SECRET"]||"782d4d14cb8fa04bd142082218da82a017319e3c78ac230810a14567e5c11786";
  const key=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return hex(await crypto.subtle.sign("HMAC",key,enc.encode("fluency-v1:"+expiry)));
}
export async function signFluency(){const expiry=String(Date.now()+365*24*60*60*1000);return expiry+"."+await signature(expiry);}
export async function validFluencyToken(token:string){const [expiry,sig,...rest]=token.split(".");if(rest.length||!expiry||!sig||!/^\d{13}$/.test(expiry)||Number(expiry)<=Date.now())return false;return equal(sig,await signature(expiry));}
