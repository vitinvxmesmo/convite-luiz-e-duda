import {createHash} from "node:crypto";
const punctuation=/[^a-z0-9\s]/g;
export function normalizeName(value:string){return value.trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(punctuation,"").replace(/\s+/g," ").trim()}
export function hasFullName(value:string){return normalizeName(value).split(" ").filter(Boolean).length>=2}
export function normalizePhone(value:string){let digits=value.replace(/\D/g,"");if(digits.length>=12&&digits.startsWith("55"))digits=digits.slice(2);if(!/^[1-9]{2}9?\d{8}$/.test(digits))throw new Error("INVALID_PHONE");return digits}
export function formatPhone(value:string){const d=value.replace(/\D/g,"").slice(-11);return d.length===11?`(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`:`(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`}
export function identityKey(type:"phone"|"name",normalized:string){return `${type}_${createHash("sha256").update(`${type}:${normalized}`).digest("hex")}`}
export function similarNameScore(a:string,b:string){const x=new Set(normalizeName(a).split(" ")),y=new Set(normalizeName(b).split(" "));const intersection=[...x].filter(t=>y.has(t)).length;return intersection/Math.max(x.size,y.size,1)}
export function findPayloadDuplicate(people:Array<{name:string;phone:string}>){const phones=new Set<string>(),names=new Set<string>();for(const person of people){const phone=normalizePhone(person.phone),name=normalizeName(person.name);if(phones.has(phone))return"phone" as const;if(names.has(name))return"name" as const;phones.add(phone);names.add(name)}return null}
