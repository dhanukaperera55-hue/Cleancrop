/* DEMO ONLY. Stands in for the online database: made-up data, kept in this browser. Nothing is sent anywhere. */
(()=>{
const NEW=document.currentScript.dataset.version==='new', KEY='cleancops-demo-'+(NEW?'new':'old');
const p2=n=>String(n).padStart(2,'0'), ds=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Australia/Melbourne'}));
const plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const today=ds(now), clone=x=>JSON.parse(JSON.stringify(x));

// ── The same made-up company for both versions ──
function seed(){
  const start=new Date(now.getFullYear(),now.getMonth()-1,1), at=ds(plus(start,-30))+'T00:00:00Z', month=ds(start).slice(0,7);
  const emp=(id,name,position,color,payRate,x={})=>({id,name,preferred:'',phone:'0400 000 00'+id.slice(1),position,skills:'General cleaning',empType:'Casual',status:'active',color,createdAt:at,updatedAt:at,
    payRate,payRateType:'hourly',superEligible:true,email:name.split(' ')[0].toLowerCase()+'@example.com',address:'Made-up address',entity:'Sole trader',abn:'',abnVerified:false,since:'2025-02',
    passport:'',passportFile:'',passportPath:'',ecName:'',ecRel:'',ecPhone:'',pli:true,pliRef:'DEMO',policeCheck:true,policeRef:'DEMO',whiteCard:false,whiteCardRef:'',wwcCheck:false,wwcRef:'',workCover:false,workCoverRef:'',
    labourHireLicence:false,labourHireLicenceRef:'',forkliftLicence:false,forkliftLicenceRef:'',bankName:'Demo Bank',bankAcctName:name,bsb:'000-000',acctNo:'DEMO',notes:'',docs:[],attachments:[],...x});
  const employees=[emp('e1','Mia Carter','Supervisor','#0d9488',40),emp('e2','Jack Nolan','Cleaner','#2563eb',32),emp('e3','Priya Shah','Cleaner','#7c3aed',30),
    emp('e4','Tom Reid','Cleaner','#db2777',90,{payRateType:'job'}),emp('e5','Zoe Lin','Cleaner','#ea580c',31,{status:'sick'}),emp('e6','Sam Hart','Cleaner','#0891b2',30)];
  const cl=(id,name,c1)=>({id,name,status:'active',createdAt:at,updatedAt:at,legal:name+' Pty Ltd',address:'Made-up address',contact:c1,phone:'0400 000 010',email:'office@example.com',c1name:c1,c1phone:'0400 000 010',c1email:'office@example.com',c2name:'',c2phone:'',c2email:'',since:'2025-01'});
  const clients=[cl('c1','Harbour Dental','Anna Bell'),cl('c2','Northside Gym','Leo Marsh'),cl('c3','Bayview School','Ruth Dale')];
  const st=(id,clientId,name,address,billing,budget,chargeRate,payRate,x={})=>({id,clientId,name,address,supervisor:'e1',daysPerWeek:5,workPublicHolidays:false,status:'active',hue:0,createdAt:at,updatedAt:at,billing,budget,chargeRate,payRate,contractStart:'2025-01-06',...x});
  const sites=[st('s1','c1','Harbour Dental Clinic','1 Sample Street, Melbourne','Hourly',3600,55,32),st('s2','c2','Northside Gym','2 Sample Street, Melbourne','Fixed monthly',5000,5000,30,{daysPerWeek:7,workPublicHolidays:true}),
    st('s3','c3','Bayview School and Community Sports Centre','3 Sample Street, Melbourne','Daily',4400,220,30)];
  const sh=(id,siteId,name,days,startTime,endTime,assignedTo,chargeRate,chargeRateType,payRate,scope,x={})=>({id,siteId,name,type:'recurring',days,date:'',startTime,endTime,staffCount:'',staffCategory:'',assignedTo,status:'active',scope,createdAt:at,updatedAt:at,chargeRate,chargeRateType,payRate,payRateType:'hourly',...x});
  const once=n=>({type:'oneoff',days:[],date:ds(plus(now,n)),staffCount:1,staffCategory:'Internal'});
  const shifts=[sh('h1','s1','Morning clean',[1,2,3,4,5],'06:00','09:00','e2',55,'hourly',32,['Vacuum floors','Clean bathrooms','Empty bins']),
    sh('h2','s2','Night clean',[0,1,2,3,4,5,6],'22:00','02:00','e3',5000,'monthly',30,['Wipe equipment','Mop floors','Clean showers']),
    sh('h3','s3','After-school clean',[1,2,3,4,5],'15:30','18:00','e4',220,'daily',90,['Classrooms','Hall floor'],{payRateType:'fixed'}),
    sh('h4','s1','Reception clean',[1,3,5,6],'10:00','12:00','e5',55,'hourly',31,['Reception desk','Glass doors']),
    sh('h5','s3','Window clean',[],'08:00','12:00','e6',100,'hourly',30,['Outside windows'],once(0)),
    sh('h6','s2','Carpet clean',[],'09:00','13:00','e2',90,'hourly',32,['Studio carpet'],once(2))];
  const jobs=[];
  for(let d=start;ds(d)<today;d=plus(d,1)) shifts.slice(0,4).forEach((s,i)=>{
    const date=ds(d), ago=Math.round((now-d)/864e5);
    if(!s.days.includes(d.getDay()) || (date.slice(5)==='12-25'&&i!==1) || (i===0&&ago<=3) || (i===3&&ago<=7)) return; // some recent shifts were missed
    const minutes=(jobs.length*7)%13, out=(t,m)=>{ const [h,x]=t.split(':').map(Number), v=(h*60+x+m)%1440; return p2(Math.floor(v/60))+':'+p2(v%60); };
    const odd=i===0&&date===month+'-1'+(new Date(start.getFullYear(),start.getMonth(),16).getDay()%6?6:8); // one impossible day to spot
    jobs.push({id:'j'+jobs.length,shiftId:s.id,siteId:s.siteId,date,assignedTo:s.assignedTo,status:'completed',leaveType:'',startedAt:date+'T08:00:00Z',completedAt:date+'T10:00:00Z',
      scope:s.scope.map((text,n)=>({id:'t'+n,text,done:true})),photos:[],receipts:[],feedback:null,cover:null,notes:'',numPeople:'',inductionDone:false,
      clockIn:odd?'00:00':out(s.startTime,2),breakStart:'',breakEnd:'',clockOut:odd?'23:00':out(s.endTime,minutes),createdAt:at,updatedAt:at});
  });
  const empinvoices=[{id:'i1',empId:'e2',month,invoiceFile:'',invoicePath:'',invoiceAmount:1900,cashAdvance:'',cashAdvanceDate:'',payDate:'',status:'submitted',uploadedAt:'',snapshot:null,createdAt:at,updatedAt:at}];
  return {day:today, t:{employees,clients,sites,shifts,jobs,empinvoices}, files:{}, session:null};
}
let data=null;
try{ data=JSON.parse(localStorage.getItem(KEY)); }catch{ /* start again */ }
if(!data || data.day!==today) data=seed(); // dates follow today, so the data starts fresh each day
const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify({...data,session:null})); }catch{ /* full: keep in memory */ } };
save();

// ── Accounts for the new version. The old one keeps its own shared logins. ──
const ACCOUNTS={manager:{role:'manager',employeeId:null},supervisor:{role:'supervisor',employeeId:'e1'},worker:{role:'field',employeeId:'e2'}};
const who=()=>ACCOUNTS[sessionStorage.getItem(KEY+'-user')];
const PRIVATE={client_private:'clients',site_private:'sites',shift_private:'shifts',employee_pay:'employees',employee_private:'employees'};
const EXTRA={
  client_private:'legal address contact phone email c1name c1phone c1email c2name c2phone c2email since', site_private:'billing budget chargeRate payRate contractStart',
  shift_private:'chargeRate chargeRateType payRate payRateType', employee_pay:'payRate payRateType superEligible',
  employee_private:'email address entity abn abnVerified since passport passportFile passportPath ecName ecRel ecPhone pli pliRef policeCheck policeRef whiteCard whiteCardRef wwcCheck wwcRef workCover workCoverRef labourHireLicence labourHireLicenceRef forkliftLicence forkliftLicenceRef bankName bankAcctName bsb acctNo notes docs attachments'};
// What each role may see in the new version, like the real access rules
function visible(table){
  if(table==='profiles'){ const u=who(); return u?[{id:'demo',active:true,...u}]:[]; }
  const base=PRIVATE[table]||table, t=data.t; let rows=t[base]||[];
  if(NEW){
    const u=who(); if(!u) return [];
    if(u.role!=='manager'){
      const me=u.employeeId, mySites=new Set(u.role==='supervisor'?t.sites.filter(s=>s.supervisor===me).map(s=>s.id):[]);
      const myShifts=new Set([...t.shifts.filter(s=>s.assignedTo===me||mySites.has(s.siteId)).map(s=>s.id),...t.jobs.filter(j=>j.assignedTo===me).map(j=>j.shiftId)]);
      const seenSites=new Set([...mySites,...t.shifts.filter(s=>myShifts.has(s.id)).map(s=>s.siteId)]);
      if(PRIVATE[table]) return table==='employee_pay'?cut(table,rows.filter(x=>x.id===me)):[];
      rows={employees:r=>u.role==='supervisor'?r:r.filter(x=>x.id===me), clients:r=>r.filter(x=>t.sites.some(s=>s.clientId===x.id&&seenSites.has(s.id))), sites:r=>r.filter(x=>seenSites.has(x.id)),
        shifts:r=>r.filter(x=>myShifts.has(x.id)), jobs:r=>r.filter(x=>x.assignedTo===me||mySites.has(x.siteId)), empinvoices:()=>[]}[base](rows);
    }
    return cut(table,rows);
  }
  return rows;
}
function cut(table,rows){
  if(PRIVATE[table]) return rows.map(x=>({id:x.id,...Object.fromEntries(EXTRA[table].split(' ').map(k=>[k,x[k]]))}));
  const hide=Object.keys(PRIVATE).filter(k=>PRIVATE[k]===table).flatMap(k=>EXTRA[k].split(' '));
  return rows.map(x=>Object.fromEntries(Object.entries(x).filter(([k])=>!hide.includes(k)||k==='phone'&&table==='employees')));
}
const LINKS={clients:[['sites','clientId']],sites:[['shifts','siteId'],['jobs','siteId']],shifts:[['jobs','shiftId']],employees:[['sites','supervisor'],['shifts','assignedTo'],['jobs','assignedTo'],['empinvoices','empId']]};
const fail=(code,message)=>{ throw {code,message}; };
function check(table,row){ // the database refusals people can meet while trying the new version
  if(!NEW || table!=='jobs') return;
  if(row.date>today && (row.status!=='scheduled'||row.clockIn||row.clockOut)) fail('23514','A job cannot be started or completed before its date.');
  const u=who(); if(u?.role!=='manager' && row.date<ds(plus(now,-1))) fail('42501','Only a manager can change jobs older than yesterday.');
}

// ── Live updates: other tabs of this demo, and this one ──
const listeners=[];
const tell=(table,ev)=>setTimeout(()=>listeners.forEach(l=>{ if(l.table===table) l.fn(ev); }),300);
addEventListener('storage',e=>{ if(e.key===KEY&&e.newValue){ data={...JSON.parse(e.newValue)}; ['employees','clients','sites','shifts','jobs','empinvoices'].forEach(t=>tell(t,{new:{},old:{}})); } });

class Query{
  constructor(table){ this.table=table; this.base=PRIVATE[table]||table; this.f=[]; this.op='read'; }
  select(){ return this; } order(){ return this; }
  eq(k,v){ this.f.push(x=>x[k]===v); return this; } in(k,v){ this.f.push(x=>v.includes(x[k])); return this; }
  range(a,b){ this.r=[a,b+1]; return this; }
  maybeSingle(){ this.one=true; return this; }
  insert(row){ this.op='add'; this.row=row; return this; } update(row){ this.op='change'; this.row=row; return this; }
  upsert(rows){ this.op='upsert'; this.row=rows; return this; } delete(){ this.op='remove'; return this; }
  run(){
    const t=data.t, base=this.base, full=id=>t[base].find(x=>x.id===id), stamp=new Date().toISOString();
    if(this.op==='read'){ let out=visible(this.table).filter(x=>this.f.every(f=>f(x))); if(this.r) out=out.slice(...this.r); return this.one?out[0]||null:out; }
    if(this.op==='upsert'){ this.row.forEach(r=>{ const i=t[base].findIndex(x=>x.id===r.id); i<0?t[base].push(r):t[base][i]={...t[base][i],...r}; }); save(); tell(base,{new:{},old:{}}); return this.row; }
    if(this.op==='add'){
      const u=who(), row={createdAt:stamp,updatedAt:stamp,...clone(this.row)};
      check(this.table,row);
      if(NEW&&base==='jobs'){
        if(t.jobs.some(j=>j.shiftId===row.shiftId&&j.date===row.date)) fail('23505','duplicate key');
        if(u.role!=='manager') row.assignedTo=t.shifts.find(s=>s.id===row.shiftId)?.assignedTo;
      }
      t[base].push(row); save(); tell(base,{new:{id:row.id}}); return cut2(this.table,[row]);
    }
    const hit=visible(this.table).filter(x=>this.f.every(f=>f(x))).map(x=>x.id);
    if(this.op==='remove'){
      if(NEW) hit.forEach(id=>{ if((LINKS[base]||[]).some(([o,k])=>t[o].some(x=>x[k]===id))) fail('23503','still linked'); });
      t[base]=t[base].filter(x=>!hit.includes(x.id)); save(); hit.forEach(id=>tell(base,{new:{},old:{id}})); return hit.map(id=>({id}));
    }
    const out=hit.map(id=>{
      const row=full(id), next={...row,...clone(this.row),updatedAt:stamp};
      check(this.table,next);
      if(NEW&&base==='jobs'&&next.status!==row.status){ if(next.status==='in_progress') next.startedAt=stamp; if(next.status==='completed') next.completedAt=stamp; }
      Object.assign(row,next); // reassigning a shift moves its unstarted jobs
      if(NEW&&base==='shifts'&&'assignedTo' in this.row) t.jobs.forEach(j=>{ if(j.shiftId===id&&j.status==='scheduled'&&j.date>=today) j.assignedTo=row.assignedTo; });
      return row;
    });
    save(); hit.forEach(id=>tell(base,{new:{id}})); return cut2(this.table,out);
  }
  then(ok,no){ return new Promise(r=>setTimeout(r,60)).then(()=>{ try{ return {data:clone(this.run()),error:null}; }catch(e){ if(!e.code) console.error(e); return {data:null,error:e.code?e:{code:'X',message:e.message}}; } }).then(ok,no); }
}
const cut2=(table,rows)=>NEW?cut(table,rows):rows;

const urls={};
const blobUrl=path=>{ if(urls[path]) return urls[path]; const d=data.files[path]; if(!d) return null; const [h,b]=d.split(','), raw=atob(b); return urls[path]=URL.createObjectURL(new Blob([Uint8Array.from(raw,c=>c.charCodeAt(0))],{type:h.match(/:(.*?);/)[1]})); };
const TYPES=/^(image\/(png|jpe?g|webp|heic|heif|gif)|application\/(pdf|msword|vnd\.openxml.*))$/;
const files={
  async upload(path,file){
    if(NEW&&!TYPES.test(file.type)) return {error:{statusCode:'415',error:'invalid_mime_type',message:'mime type '+file.type+' is not supported'}};
    urls[path]=URL.createObjectURL(file);
    if(file.size<400000) data.files[path]=await new Promise(r=>{ const f=new FileReader(); f.onload=()=>r(f.result); f.readAsDataURL(file); });
    save(); return {data:{path},error:null};
  },
  getPublicUrl:path=>({data:{publicUrl:blobUrl(path)||''}}),
  async createSignedUrl(path){ const u=blobUrl(path); return u?{data:{signedUrl:u},error:null}:{data:null,error:{message:'Object not found'}}; },
  async remove(list){ list.forEach(p=>delete data.files[p]); save(); return {data:[],error:null}; },
};
const session=()=>{ const n=sessionStorage.getItem(KEY+'-user'); return n?{user:{id:'demo',email:n+'@example.com'}}:null; };
const auth={
  async getSession(){ return {data:{session:session()}}; }, async getUser(){ return {data:{user:session()?.user}}; }, onAuthStateChange(){ return {}; },
  async signInWithPassword({email,password}){ const n=email.split('@')[0]; if(!ACCOUNTS[n]||password!=='demo') return {error:{message:'Invalid login credentials'}}; sessionStorage.setItem(KEY+'-user',n); return {data:{},error:null}; },
  async signOut({scope}={}){ if(scope!=='others') sessionStorage.removeItem(KEY+'-user'); return {error:null}; },
  async updateUser(){ return {error:{message:'Passwords cannot be changed in the demo.'}}; }, async resetPasswordForEmail(){ return {error:null}; },
};
window.supabase={createClient:()=>({from:t=>new Query(t),auth,storage:{from:()=>files},removeChannel(){},
  channel(){ const c={state:'joined',on(_,o,fn){ listeners.push({table:o.table,fn}); return c; },subscribe(f){ setTimeout(()=>f?.('SUBSCRIBED')); return c; }}; return c; }})};

// ── A small label, and one-click sign-in for the new version ──
document.addEventListener('DOMContentLoaded',()=>{
  const tag=document.createElement('div');
  tag.className='no-print'; tag.id='demoTag';
  tag.style.cssText='position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:900;display:flex;gap:12px;align-items:center;white-space:nowrap;background:#0f172a;color:#fff;font:600 12px/1 system-ui,sans-serif;padding:9px 14px;border-radius:99px;box-shadow:0 2px 10px rgba(0,0,0,.3)';
  tag.innerHTML=`<span>${NEW?'New':'Old'} version demo</span><a href="${NEW?'old':'new'}.html" style="color:#7dd3fc">Open ${NEW?'old':'new'}</a><button type="button" style="background:none;border:0;padding:0;color:#7dd3fc;font:inherit;cursor:pointer;text-decoration:underline">Reset data</button>`;
  tag.querySelector('button').onclick=()=>{ if(confirm('Put the demo data back as it was?')){ localStorage.removeItem(KEY); location.reload(); } };
  document.body.append(tag);
  if(!NEW) return;
  const box=document.createElement('div');
  box.style.cssText='margin-top:18px;padding-top:14px;border-top:1px solid #e2e8f0;font-size:13px;display:grid;gap:8px';
  box.innerHTML='<div>Demo: choose who to sign in as</div>'+['manager','supervisor','worker'].map(n=>`<button type="button" class="btn block" data-n="${n}">${n[0].toUpperCase()+n.slice(1)}</button>`).join('');
  box.onclick=e=>{ const n=e.target.dataset.n; if(n){ document.getElementById('loginUser').value=n+'@example.com'; document.getElementById('loginPass').value='demo'; document.getElementById('loginBtn').click(); } };
  document.querySelector('.login-card').append(box);
});
})();
