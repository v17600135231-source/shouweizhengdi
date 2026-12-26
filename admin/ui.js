const $=s=>document.querySelector(s),view=$('#view'),dialog=$('dialog')
const token=location.hash.slice(1)||sessionStorage.ops
if(token)sessionStorage.ops=token
history.replaceState(null,'','/')
const sections=['数据总览','金币与收益','基地建筑','防御设施','步兵单位','战车与航空','敌军单位','首领','战区与关卡','版本记录']
const labels={cost:'造价',health:'基础耐久',damage:'伤害',period:'间隔 / 秒',range:'射程',lv2:'2级 / 秒',lv3:'3级 / 秒',lv4:'4级 / 秒',lv5:'5级 / 秒',income:'每秒产金',kill:'击杀金币',bonus:'过关补给',endless:'无尽起始金',cash:'战区起始金',waves:'波数',strength:'敌血倍率'}
let data,patch,page=0,scope=1,days=7,target=null,busy=false
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const fmt=n=>Number(n).toLocaleString('zh-CN')
const table=(head,body)=>'<table><thead><tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+body.join('')+'</tbody></table>'
async function request(action,params={}){
 const r=await fetch('/ops',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({action,scope,days,...params})})
 const body=await r.json()
 if(!r.ok)throw Error(body.error||'请通过启动终端的链接登录')
 return body
}
function value(src,id,k,v){return src[id]?.[k]??(id[0]==='s'?src.eco?.[k]:null)??v}
function changes(){
 const lines=[]
 for(const [id,name,g,fields] of data.rows)for(const [k,v] of Object.entries(fields)){
  if(data.settings[id]?.[k]!==patch[id]?.[k])lines.push(esc(sections[g+1]+' · '+name+' / '+labels[k]+'　'+value(data.settings,id,k,v)+' → '+value(patch,id,k,v))+(patch[id]?.[k]==null?'（恢复默认）':''))
 }
 return lines
}
function refreshBadge(){
 const n=changes().length
 $('#review').textContent='检查变更 ('+n+')'
 $('#review').disabled=!n
}
function render(){
 if(!data)return
 $('h1').textContent=sections[page]
 $('nav').innerHTML=sections.map((s,i)=>'<button data-tab="'+i+'" class="'+(page===i?'active':'')+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+s+'</button>').join('')
 $('#version').textContent='V'+data.version
 $('#state').textContent=(data.demo?'演示数据 · 仅当前进程有效　':'')+(scope?'测试区':'正式区 · 发布会影响玩家')+'　'+(page?'下次登录加载数值，波数与起始金币在新战区生效。':'北京时间 · 统计已上报的结算，离线退出可能未计入。')
 refreshBadge()
 if(page===0){
  const sum=(key,list=data.results)=>list.reduce((s,x)=>s+Number(x[key]),0)
  const cards={'累计账号':data.total,'活跃玩家':data.active,'登录次数':sum('logins',data.daily),'结算局数':sum('games'),'战斗产金':sum('gold')}
  const peak=Math.max(1,...data.daily.map(x=>x.users))
  view.innerHTML='<div class="stats">'+Object.entries(cards).map(([k,v])=>'<article>'+k+'<strong>'+fmt(v)+'</strong></article>').join('')+'</div><section><h2>每日活跃玩家</h2><div class="plot">'+(data.daily.map(x=>'<div>'+x.users+'<i style="height:'+Math.round(115*x.users/peak)+'px"></i>'+x.date.slice(5)+'</div>').join('')||'暂无登录记录')+'</div></section><section><h2>关卡表现</h2>'+table(['关卡','结算局数','胜率','场均波数','场均击杀','场均产金','平均时长 / 秒'],data.results.map(x=>'<tr><td>'+(x.zone<0?'无尽模式':(x.zone+1)+'-'+(x.stage+1))+'</td><td>'+fmt(x.games)+'</td><td>'+(x.zone<0?'—':(100*x.wins/x.games).toFixed(1)+'%')+'</td>'+['waves','kills','gold','seconds'].map(k=>'<td>'+fmt(Math.round(x[k]/x.games))+'</td>').join('')+'</tr>'))+'</section>'
 }else if(page===9){
  view.innerHTML='<section>'+table(['版本','发布时间','说明','操作'],[...data.history,{version:0,note:'随包默认值',stamp:'—'}].map(x=>'<tr><td>V'+x.version+'</td><td>'+esc(x.stamp)+'</td><td>'+esc(x.note)+'</td><td>'+(x.version===data.version?'<em>当前版本</em>':'<button data-back="'+x.version+'">回滚</button>')+'</td></tr>'))+'</section>'
 }else{
  view.innerHTML='<input id="search" placeholder="搜索名称或关卡编号">'+(page===8?' <select id="zone">'+data.rows.filter(x=>x[0][0]==='z').map(x=>'<option value="'+x[0].slice(1)+'">'+esc(x[1])+'</option>').join('')+'</select>':'')+'<section id="grid"></section>'
  $('#search').oninput=grid
  if($('#zone'))$('#zone').onchange=()=>{$('#search').value='';grid()}
  grid()
 }
}
function grid(){
 const q=$('#search').value.trim(),z=$('#zone')?.value
 const rows=data.rows.filter(([id,n,g])=>g===page-1&&(q?n.includes(q):!z||id==='z'+z||id.startsWith('s'+z+'-')))
 $('#grid').innerHTML=table(['对象','基础参数 · 金色为自定义值',''],rows.map(([id,n,,fields])=>'<tr><td>'+esc(n)+'</td><td>'+Object.entries(fields).map(([k,v])=>{
  const [min,max]=data.limits[k]
  return '<label>'+labels[k]+'<input type="number" data-id="'+id+'" data-key="'+k+'" data-default="'+v+'" min="'+min+'" max="'+max+'" step="'+(['strength','period'].includes(k)?'any':1)+'" class="'+(patch[id]?.[k]!=null?'changed':'')+'" value="'+value(patch,id,k,v)+'"></label>'
 }).join('')+'</td><td><button data-reset="'+id+'">重置</button></td></tr>'))
 if(page===8)$('#grid').insertAdjacentHTML('beforeend','<p>每关 10–40 波，全战役波数须保持不递减。重置小关后继承全局收益。第 5 关结束后不结转金币。</p>')
}
view.oninput=view.onchange=e=>{
 const el=e.target,{id,key}=el.dataset
 if(!id)return
 if(!el.value||!el.checkValidity()){if(e.type==='input')return;alert('数值范围 '+el.min+' – '+el.max+'，请检查精度');grid();return}
 const v=Number(el.value)
 if(v===Number(el.dataset.default)&&!(id[0]==='s'&&patch.eco?.[key]!=null)){
  if(patch[id])delete patch[id][key]
 }else (patch[id]??={})[key]=v
 if(patch[id]&&!Object.keys(patch[id]).length)delete patch[id]
 el.classList.toggle('changed',patch[id]?.[key]!=null)
 refreshBadge()
}
function review(v=null){
 target=v
 $('#changes').innerHTML='<b>'+(scope?'测试区':'正式区')+' · V'+data.version+'</b><br>'+(v===null?changes().join('<br>'):'将完整配置恢复到 V'+v+'，并生成新版本。')
 $('#note').value=v===null?'':'回滚至 V'+v
 dialog.showModal()
}
view.onclick=e=>{
 const {reset,back}=e.target.dataset
 if(reset){delete patch[reset];refreshBadge();grid()}
 if(back&&!changes().length)review(+back)
 else if(back)alert('请先发布或放弃草稿')
}
$('nav').onclick=e=>{const btn=e.target.closest('button');if(btn){page=+btn.dataset.tab;render();scrollTo(0,0)}}
$('#review').onclick=()=>review()
$('#cancel').onclick=()=>dialog.close()
$('form').onsubmit=async e=>{
 e.preventDefault()
 if(busy)return
 busy=true;$('#commit').disabled=true
 try{
  await request(target===null?'publish':'rollback',{base:data.version,note:$('#note').value,target,settings:patch})
  dialog.close();data=null;view.replaceChildren();await load()
 }catch(e){alert(e.message)}
 finally{busy=false;$('#commit').disabled=false}
}
async function load(){
 const old=scope,oldDays=days
 if(data&&changes().length&&!confirm('刷新将放弃未发布修改，继续吗？')){$('#scope').value=scope;$('#days').value=days;return}
 scope=+$('#scope').value;days=+$('#days').value
 $('main').inert=true;$('aside').inert=true
 try{data=await request('read');patch=structuredClone(data.settings);render()}
 catch(e){days=oldDays;$('#days').value=days;scope=old;$('#scope').value=scope;$('#state').textContent=e.message}
 finally{$('main').inert=false;$('aside').inert=false}
}
$('#scope').onchange=$('#days').onchange=$('#refresh').onclick=load
window.onbeforeunload=e=>{if(data&&changes().length){e.preventDefault();e.returnValue=true}}
load()
