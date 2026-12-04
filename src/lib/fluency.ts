import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { signFluency, validFluencyToken, validFluencyKey } from "./fluency.server";
export const activateFluency = createServerFn({method:"POST"}).inputValidator(z.string().min(1).max(80)).handler(async ({data}):Promise<{token?:string;error?:string}>=>{
  if(!await validFluencyKey(data))return {error:"Chave inválida. Confira as letras maiúsculas e minúsculas."};
  return {token:await signFluency()};
});
export const checkFluency = createServerFn({method:"POST"}).inputValidator(z.string().max(256)).handler(async ({data})=>validFluencyToken(data));
