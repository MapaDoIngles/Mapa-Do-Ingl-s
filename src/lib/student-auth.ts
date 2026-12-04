import { createServerFn } from "@tanstack/react-start";
import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";
import { z } from "zod";
import { timingSafeEqual, createHash } from "node:crypto";
import type { AccessResult, Student } from "../components/StudentAccess";

const cookie="__Host-mdi-student";
const identity=z.object({name:z.string().trim().min(2).max(80),email:z.string().trim().email().max(254).transform(v=>v.toLowerCase())});
const password=z.string().min(10).max(128);
const key=z.string().min(1).max(256);
type AuthUser={id:string;email?:string;email_confirmed_at?:string;app_metadata?:Record<string,unknown>;user_metadata?:Record<string,unknown>};
type Token={access_token:string;expires_in:number;user?:AuthUser};
function config(){
 const url=process.env.SUPABASE_URL;
 const api=process.env.SUPABASE_PUBLISHABLE_KEY;
 if(!url||!api)throw Error("AUTH_NOT_CONFIGURED");
 return {url:url.replace(/\/$/,""),api};
}
function initialKeyValid(input:string){
 const expected=process.env.MDI_INITIAL_ACCESS_KEY;
 if(!expected)return false;
 const digest=(s:string)=>createHash("sha256").update(s).digest();
 return timingSafeEqual(digest(input),digest(expected));
}
async function authRequest(path:string,method:"POST"|"GET"|"PUT",body?:object,token?:string){
 const {url,api}=config();
 const res=await fetch(url+"/auth/v1/"+path,{method,headers:{apikey:api,"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},...(body?{body:JSON.stringify(body)}:{}),cache:"no-store",signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw Error("AUTH_REQUEST_FAILED");
 return res.json();
}
function studentFrom(u:AuthUser):Student|null{
 // Entitlement and purchase name must be provisioned by a trusted checkout integration.
 // Never grant access using user-editable user_metadata.
 if(!u.id||!u.email||!u.email_confirmed_at||u.app_metadata?.mdi_purchase_active!==true)return null;
 const name=u.app_metadata?.mdi_purchase_name;
 if(typeof name!=="string"||!name.trim())return null;
 return {id:u.id,email:u.email,name:name.trim().slice(0,80)};
}
function writeSession(t:Token){
 if(!t.access_token)throw Error("AUTH_TOKEN_MISSING");
 setCookie(cookie,t.access_token,{httpOnly:true,secure:true,sameSite:"strict",path:"/",maxAge:Math.max(0,Math.min(3600,Number(t.expires_in)||3600))});
}
export async function getVerifiedStudent():Promise<Student|null>{
 const token=getCookie(cookie);
 if(!token)return null;
 try{return studentFrom(await authRequest("user","GET",undefined,token));}catch{return null;}
}
const authError=(e:unknown):AccessResult=>({error:e instanceof Error&&e.message==="AUTH_NOT_CONFIGURED"?"O acesso ainda está em configuração.":"Não foi possível validar o acesso. Confira seus dados e tente novamente."});
export const currentStudent=createServerFn({method:"GET"}).handler(async()=>({student:await getVerifiedStudent()}));
export const loginStudent=createServerFn({method:"POST"}).inputValidator(identity.extend({password:z.string().min(1).max(128)})).handler(async({data}):Promise<AccessResult>=>{
 try{
  const token:Token=await authRequest("token?grant_type=password","POST",{email:data.email,password:data.password});
  const student=studentFrom(await authRequest("user","GET",undefined,token.access_token));
  if(!student)return {error:"Não foi possível validar o acesso. Confira os dados da compra."};
  writeSession(token);return {student};
 }catch(e){return authError(e);}
});
export const requestStudentCode=createServerFn({method:"POST"}).inputValidator(identity.extend({key})).handler(async({data}):Promise<AccessResult>=>{
 try{
  config();
  if(!initialKeyValid(data.key))return {error:"Confira a chave recebida na área de membros."};
  // Existing, purchase-provisioned users only. Supabase rate limits OTP requests.
  try{await authRequest("otp","POST",{email:data.email,create_user:false});}catch{/* avoid exposing registered email addresses */}
  return {sent:true};
 }catch(e){return authError(e);}
});
export const activateStudent=createServerFn({method:"POST"}).inputValidator(identity.extend({key,code:z.string().regex(/^\d{6,10}$/),password})).handler(async({data}):Promise<AccessResult>=>{
 try{
  config();
  if(!initialKeyValid(data.key))return {error:"Confira a chave recebida na área de membros."};
  const token:Token=await authRequest("verify","POST",{email:data.email,token:data.code,type:"email"});
  const student=studentFrom(await authRequest("user","GET",undefined,token.access_token));
  if(!student)return {error:"Não foi possível validar o acesso. Confira os dados da compra."};
  await authRequest("user","PUT",{password:data.password},token.access_token);
  const fresh:Token=await authRequest("token?grant_type=password","POST",{email:student.email,password:data.password});
  writeSession(fresh);return {student};
 }catch(e){return authError(e);}
});
export const changeStudentPassword=createServerFn({method:"POST"}).inputValidator(z.object({currentPassword:z.string().min(1).max(128),password})).handler(async({data}):Promise<AccessResult>=>{
 try{
  const student=await getVerifiedStudent();if(!student)return {error:"Entre novamente na sua conta."};
  const verified:Token=await authRequest("token?grant_type=password","POST",{email:student.email,password:data.currentPassword});
  const owner=studentFrom(await authRequest("user","GET",undefined,verified.access_token));
  if(owner?.id!==student.id)return {error:"Não foi possível validar a conta."};
  await authRequest("user","PUT",{password:data.password},verified.access_token);
  const fresh:Token=await authRequest("token?grant_type=password","POST",{email:student.email,password:data.password});
  writeSession(fresh);return {student};
 }catch(e){return authError(e);}
});
export const logoutStudent=createServerFn({method:"POST"}).handler(async()=>{
 const token=getCookie(cookie);
 if(token)try{await authRequest("logout?scope=local","POST",undefined,token);}catch{/* clear browser session even if provider is unavailable */}
 deleteCookie(cookie,{path:"/",secure:true,sameSite:"strict"});return {ok:true};
});
