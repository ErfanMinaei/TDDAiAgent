import fs from 'node:fs';
import path from 'node:path';
export const excluded = new Set(['node_modules','.git','dist','coverage','.tdd-agent','build']);
export function safeFile(root:string, relative:string):string {
 const absolute=path.resolve(root,relative); const base=fs.realpathSync(root);
 const rel=path.relative(base,absolute); if(!rel || rel.startsWith('..'+path.sep)||path.isAbsolute(rel)||rel==='..') throw Error('Path outside workspace');
 let cursor=absolute; while(!fs.existsSync(cursor)) cursor=path.dirname(cursor);
 const actual=path.relative(base,fs.realpathSync(cursor)); if(actual==='..'||actual.startsWith('..'+path.sep)||path.isAbsolute(actual)) throw Error('Symlink outside workspace');
 if(rel.split(path.sep).some(p=>excluded.has(p)||p.startsWith('.env'))) throw Error('Excluded path');
 return absolute;
}
export function files(root:string):string[] {
 const result:string[]=[]; function visit(dir:string){for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(e.name.startsWith('.')||excluded.has(e.name)||e.isSymbolicLink())continue;const p=path.join(dir,e.name);if(e.isDirectory())visit(p);else if(/\.tsx?$/.test(e.name)&&!e.name.endsWith('.d.ts'))result.push(path.relative(root,p));}} visit(root);return result.sort();
}
export function readSource(root:string,file:string){if(!/\.tsx?$/.test(file))throw Error('Only TypeScript source files are supported');const p=safeFile(root,file); if(fs.statSync(p).size>80000)throw Error('Source exceeds 80 KB');return fs.readFileSync(p,'utf8');}
