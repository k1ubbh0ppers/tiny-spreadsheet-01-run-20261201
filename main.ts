import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let RT;
function P(src){
RT=[];const ts=[];let m,i=0;T.lastIndex=0;
while(T.lastIndex<src.length&&(m=T.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const b=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
const p=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),g=[0,1,2,3].map(i=>i<2?Math.min(p[i],q[i]):Math.max(p[i-2],q[i-2]));RT.push(g);return['g',g,p===q];}
if(t[4]){const v=t[4].toUpperCase(),a=[];
if(!op('('))return v==='TRUE'||v==='FALSE'?['l',v==='TRUE']:['m',v];
for(i++;!op(')');op(',')&&i++)a.push(x());i++;return['f',v,a];}
const e=x();i++;return e;};
const u=()=>op('-')||op('+')?['n',ts[i++][5],u()]:p();
const c=()=>{let a=u();for(;op('%');i++)a=['p',a];return a};
const x=b(b(b(b(b(c,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return x();}
const G=n=>new Date(n*864e5).toJSON().slice(0,10).split('-').map(Number);
function W(text){
const[V,Z,R,A,U,C,M]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'].map(e=>({e}));
const K=new Map();
for(const line of text.split('\n')){
if(!line)continue;
const[ref,s]=line.split('\t'),x={c:ref.charCodeAt(0)-64,r:+ref.slice(1),f:ref};
if(s[0]==='='){x.a=P(s.slice(1));x.q=RT;}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
K.set(x.r*32+x.c,x);}
const L=[...K].filter(([,x])=>x.a);
for(const[,x]of L){const s=new Set();for(const q of x.q)for(const[,y]of L)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])s.add(y.r*32+y.c);x.d=s;}
const X=new Set();
for(const[k]of L){const s=new Set([k]),q=[...K.get(k).d];while(q.length){const y=q.pop();if(y===k){X.add(k);break}if(!s.has(y)){s.add(y);q.push(...K.get(y).d);}}}
const f=x=>isFinite(x)?x:U;
const g=(c,r)=>{const x=K.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(X.has(r*32+c))return C;if(x.v==undefined)x.v=e(x.a)??0;return x.v;};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(v===+v)return v;if(v==null)return 0;if(v?.e)return v;if(v===!!v)return v?1:0;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:V;};
const S=v=>v===v+''?v:v==null?'':v?.e?v:v===!!v?(v?'TRUE':'FALSE'):v===0?'0':String(+v.toPrecision(15));
const B=v=>{if(v===!!v)return v;if(v?.e)return v;if(v==null)return false;if(v===+v)return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??V;};
const rk=v=>v===+v?0:v===v+''?1:2;
const z=(a,b)=>a==null?(b===+b?0:b===b+''?'':false):a;
const od=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return(x>y)-(x<y);if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const rc=n=>n[0]==='g'?n[1]:null;
const Q=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o;};
const ag=a=>{let s=0,c=0,l=1/0,h=-1/0;for(const n of a){const q=rc(n);for(const v of q?Q(q):[N(e(n))]){if(v?.e)return v;if(q&&v!==+v)continue;s+=v;c++;l=v<l?v:l;h=v>h?v:h;}}return[s,c,l,h]};
const l=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||x?.e||v?.e||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>v?.e?v:Math.trunc(v),H=x=>wh(N(e(x)));
const s=(a,l)=>{const t=S(e(a[0]));if(t?.e)return t;const n=a.length===2?H(a[1]):1;if(n?.e)return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const p=(a,k)=>{let n=N(e(a[0]));if(n?.e)return n;n=Math.floor(n);return n<61||n>2958465?U:G(n-25569)[k];};
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const y=(a,f)=>{const x=ag(a);return x?.e?x:f(x);};
const F={
SUM:a=>y(a,x=>f(x[0])),
AVERAGE:a=>y(a,x=>x[1]?f(x[0]/x[1]):Z),
MIN:a=>y(a,x=>x[1]?x[2]:0),
MAX:a=>y(a,x=>x[1]?x[3]:0),
COUNT:a=>a.reduce((n,x)=>{const q=rc(x);if(q)return n+Q(q).filter(v=>v===+v).length;const v=e(x);return n+(v===+v||v===!!v||(v===v+''&&!N(v)?.e)?1:0);},0),
IF:a=>{const c=B(e(a[0]));if(c?.e)return c;return c?e(a[1]):a.length===3?e(a[2]):false;},
VLOOKUP:a=>{const v=e(a[0]);if(v?.e)return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const c=H(a[2]);if(c?.e)return c;const p=a.length===4?B(e(a[3])):true;if(p?.e)return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=l(v,Q([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:g(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return V;let r=H(a[1]);if(r?.e)return r;let c=1;if(a.length===3){c=H(a[2]);if(c?.e)return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return g(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=e(a[0]);if(v?.e)return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=H(a[2]);if(t?.e)return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=l(v,Q(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?Q(q):[e(x)]){const t=S(v);if(t?.e)return t;s+=t;}}return s;},
LEFT:a=>s(a,1),RIGHT:a=>s(a,0),
LEN:a=>{const t=S(e(a[0]));return t?.e?t:t.length;},
DATE:a=>{const p=a.map(H);for(const v of p)if(v?.e)return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const t=y*12+m-1,yy=Math.floor(t/12),s=Date.UTC(yy,t%12,1)/864e5+d+25568;return s<61||s>2958465?U:s;},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)};
function e(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?g(n[1][0],n[1][1]):V;
if(k==='m')return M;
if(k==='n'){const v=e(n[2]),x=N(v);return n[1]==='+'?v:x?.e?x:x===0?0:-x;}
if(k==='p'){const x=N(e(n[1]));return x?.e?x:x/100;}
if(k==='f'){const f=F[n[1]],a=AR[n[1]];return f?a&&(n[2].length<(a/10|0)||n[2].length>a%10)?V:f(n[2]):M;}
const op=n[1],a=e(n[2]),b=e(n[3]);
if(op==='&'){const s=S(a);if(s?.e)return s;const t=S(b);return t?.e?t:s+t;}
if('=<>'.includes(op[0])){if(a?.e)return a;if(b?.e)return b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=N(a);if(x?.e)return x;const y=N(b);if(y?.e)return y;
if(op==='/')return y===0?Z:f(x/y);
if(op==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return Z;const p=x**y;return p!==p?U:f(p);}
return f(op==='+'?x+y:op==='-'?x-y:x*y);}
return L.map(([,x])=>x.f+'\t'+((v=>v?.e?v.e:v===!!v?(v?'TRUE':'FALSE'):v===v+''?JSON.stringify(v):v==null?'0':String(v||0))(g(x.c,x.r)))+'\n').join('');}
for(const id of f.readdirSync(I))f.mkdirSync(O+'/'+id,{recursive:true}),f.writeFileSync(O+'/'+id+'/values.txt',W(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
