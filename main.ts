import{mkdirSync as j,readdirSync as k,readFileSync as l,writeFileSync as m}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,fl=Math.floor,E=c=>({e:c});
const[eV,eD,eR,eN,eA,eU]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!'].map(E);
const e=v=>v&&v.e;
const nn=v=>typeof v==='number',ns=v=>typeof v==='string',nb=v=>typeof v==='boolean';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src,rs){const ts=[];let m,i=0;while(m=TOK.exec(src))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const prim=()=>{const t=ts[i++];if(t[1])return[0,+t[1]];if(t[2])return[0,t[2].slice(1,-1).replace(/""/g,'"')];if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at),r=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];rs.push(r);return[1,r,p===q];}if(t[4]){const w=t[4].toUpperCase(),args=[];if(!op('('))return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[2,w];for(i++;!op(')');op(',')&&i++)args.push(ex(0));i++;return[3,w,args];}const x=ex(0);i++;return x;};
const un=()=>{let a=op('-')||op('+')?[4,ts[i++][5],un()]:prim();for(;op('%');i++)a=[5,a];return a;};
const ex=d=>{let a=d===5?un():ex(d+1);while(d<5&&[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']][d].includes(ts[i]?.[5]))a=[6,ts[i++][5],a,ex(d+1)];return a;};
return ex(0);}
const days=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5;
const civil=z=>{const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>nn(v)?v:v===null?0:e(v)?v:nb(v)?v?1:0:((m)=>m?m[2]?+m[1]/100:+m[1]:eV)(NR.exec(v));
const T=v=>ns(v)?v:v===null?'':e(v)?v:nb(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>nb(v)?v:e(v)?v:v===null?false:nn(v)?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:eV;
const rk=v=>nn(v)?0:ns(v)?1:2;
const bl=(v,w)=>v===null?(nn(w)?0:ns(w)?'':false):v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a)-rk(b);if(x)return x;if(ns(a)){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
function W(text){const M=new Map(),Q=[];
for(const line of text.split('\n').filter(Boolean)){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r};
if(s[0]==='='){const rs=[];x.a=P(s.slice(1),rs);x.rs=rs;Q.push([ref,c,r]);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x);}
const fs=[...M.values()].filter(x=>x.a);
for(const f of fs)f.d=fs.filter(g=>f.rs.some(q=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]));
const Y=new Set();
for(const f of fs){const seen=[f];const dfs=v=>v.d.some(w=>w===f||!seen.includes(w)&&seen.push(w)&&dfs(w));if(dfs(f))Y.add(f);}
const f=x=>isFinite(x)?x:eU;
const G=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return E('#CIRC!');if(!('v' in x)){const v=V(x.a);x.v=v===null?0:v;}return x.v;};
const rect=n=>n[0]===1?n[1]:null;
const A=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(G(c,r));return o;};
const K=(v,l,t)=>{let j=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t&&!o)return k;if(t){if(t>0?o<=0:o>=0)j=k;else break;}}return j;};
const cnt=(a,l,h)=>a.length>=l&&a.length<=h;
const gi=(a,i)=>{const v=N(V(a[i]));return e(v)?v:Math.trunc(v);};
function side(a,l){if(!cnt(a,1,2))return eV;const t=T(V(a[0]));if(e(t))return t;let n=1;if(a[1]){n=gi(a,1);if(e(n))return n;}if(n<0)return eV;return l?t.slice(0,n):t.slice(t.length-n);}
function part(a,k){if(!cnt(a,1,1))return eV;let n=N(V(a[0]));if(e(n))return n;n=fl(n);if(n<61||n>2958465)return eU;return civil(n-25569)[k];}
const agg=(a,g)=>{const o=[];for(const n of a){const q=rect(n);if(q){for(const v of A(q)){if(e(v))return v;if(nn(v))o.push(v);}}else{const v=N(V(n));if(e(v))return v;o.push(v);}}return g(o);};
const F={
SUM:a=>agg(a,x=>f(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>agg(a,x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):eD),
MIN:a=>agg(a,x=>x.length?Math.min(...x):0),
MAX:a=>agg(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of A(q))n+=nn(v);continue;}const v=V(x);n+=nn(v)||nb(v)||ns(v)&&!e(N(v))?1:0;}return n;},
IF:a=>{if(!cnt(a,2,3))return eV;const c=B(V(a[0]));if(e(c))return c;return c?V(a[1]):a.length===3?V(a[2]):false;},
VLOOKUP:a=>{if(!cnt(a,3,4))return eV;const v=V(a[0]);if(e(v))return v;if(v===null)return eA;const q=rect(a[1]);if(!q)return eV;const col=gi(a,2);if(e(col))return col;const ap=a.length<4||B(V(a[3]));if(e(ap))return ap;if(col<1)return eV;if(col>q[2]-q[0]+1)return eR;const k=K(v,A([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return eA;return G(q[0]+col-1,q[1]+k);},
INDEX:a=>{if(!cnt(a,2,3))return eV;const q=rect(a[0]);if(!q)return eV;let row=gi(a,1),col=1;if(e(row))return row;if(a.length===3){col=gi(a,2);if(e(col))return col;}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)return eV;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return eR;return G(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{if(!cnt(a,2,3))return eV;const v=V(a[0]);if(e(v))return v;if(v===null)return eA;const q=rect(a[1]);if(!q)return eV;let t=a.length===3?gi(a,2):1;if(e(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return eA;const k=K(v,A(q),t);return k<0?eA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?A(q):[V(x)]){const t=T(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{if(!cnt(a,1,1))return eV;const t=T(V(a[0]));return e(t)?t:t.length;},
DATE:a=>{if(!cnt(a,3,3))return eV;const y=gi(a,0),m=gi(a,1),d=gi(a,2);if(e(y))return y;if(e(m))return m;if(e(d))return d;if(y<1900||y>9999)return eU;const ms=y*12+(m-1),yy=fl(ms/12),s=days(yy,ms-yy*12+1,1)+(d-1)+25569;if(!(s>=61&&s<=2958465))return eU;return s;},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2)};
function V(n){const[k,a,b,c]=n;
if(k===0)return a;if(k===1)return b?G(a[0],a[1]):eV;if(k===2)return eN;
if(k===4){const v=V(b);if(a==='+')return v;const x=N(v);return e(x)?x:-x;}
if(k===5){const x=N(V(a));return e(x)?x:x/100;}
if(k===3)return F[a]?F[a](b):eN;
const x=V(b),y=V(c);
if(a==='&'){const s=T(x);if(e(s))return s;const t=T(y);return e(t)?t:s+t;}
const i=['=','<>','<','>','<=','>='].indexOf(a);
if(i>=0){if(e(x))return x;if(e(y))return y;const o=ord(x,y);return[o===0,o!==0,o<0,o>0,o<=0,o>=0][i];}
const u=N(x);if(e(u))return u;const w=N(y);if(e(w))return w;
if(a==='/')return w===0?eD:f(u/w);
if(a==='^'){if(u===0)return w===0?eU:w<0?eD:0;const p=Math.pow(u,w);return p!==p?eU:f(p);}
return f(a==='+'?u+w:a==='-'?u-w:u*w);}
return Q.map(o=>{const v=G(o[1],o[2]);return`${o[0]}\t${e(v)?v.e:nb(v)?v?'TRUE':'FALSE':ns(v)?JSON.stringify(v):''+(v||0)}\n`;}).join``;}
for(const id of k(I)){j(O+'/'+id,{recursive:true});m(O+'/'+id+'/values.txt',W(l(I+'/'+id+'/workbook.txt','utf8')));}
