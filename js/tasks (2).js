
(function(){
var CFG={url:'https://fhwrnscmpojwjnigzjch.supabase.co',key:'sb_publishable_jRww9AQNE0T0J334o_ztMg_JUnaFNes'};
var $=function(i){return document.getElementById(i)};
var CODE=(new URLSearchParams(location.search).get('k')||'').trim();
var TOKEN=null, ME=null, DATA={tasks:[],team:[],weekly:[],template:[]}, ISADMIN=false, FULL=false;
var F={person:'',q:'',domain:'',status:'',urgent:false,arch:false};
var STATUSES=['עוד לא התחיל','בתהליך','בוצע'];

function api(path,opt){opt=opt||{};var h={apikey:CFG.key,Authorization:'Bearer '+(TOKEN||CFG.key),'Content-Type':'application/json'};
  if(opt.prefer)h.Prefer=opt.prefer;
  return fetch(CFG.url+path,{method:opt.method||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined})}
function rpc(n,b){return api('/rest/v1/rpc/'+n,{method:'POST',body:b||{}})}
function msg(t,cls){var b=$('boot');b.hidden=false;b.textContent=t||'';b.className='lead '+(cls||'')}

function load(){
  if(CODE){
    msg('טוען…');
    return rpc('alhamoked_tasks_person',{p_code:CODE}).then(function(r){return r.json()}).then(function(j){
      if(!j||!j.ok){msg('הקישור לא תקין או שאינו פעיל. בקשו קישור חדש מאדם.','err');return}
      ME=j.person;DATA.tasks=j.tasks||[];DATA.weekly=j.weekly||[];DATA.team=j.team||[];DATA.template=j.template||[];
      FULL=true;$('vtitle').textContent='משימות הצוות';
      start();
    }).catch(function(){msg('הטעינה נכשלה. נסו לרענן.','err')});
  }
  msg('כדי לראות את המשימות צריך את הקישור האישי שלכם.','err');
}

function adminLoad(){
  msg('טוען…');
  return rpc('alhamoked_tasks_all').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
    if(!j||!j.ok)throw 0;
    ISADMIN=true;FULL=true;DATA.tasks=j.tasks||[];DATA.team=j.team||[];DATA.weekly=j.weekly||[];DATA.template=j.template||[];
    $('vtitle').textContent='משימות הצוות';
    if(!DATA.team.length){}else{$('pchips').hidden=false}
    start();
  }).catch(function(){TOKEN=null;localStorage.removeItem('alhamoked_tasks_token');var b=$('boot');if(b)b.hidden=true;var lg=$('login');if(lg)lg.hidden=false;var lm=$('lmsg');if(lm)lm.textContent=''});
}

$('lform').addEventListener('submit',function(e){e.preventDefault();$('lmsg').textContent='נכנס…';
  fetch(CFG.url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:CFG.key,'Content-Type':'application/json'},body:JSON.stringify({email:$('em').value.trim(),password:$('pw').value})})
  .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){TOKEN=j.access_token;localStorage.setItem('alhamoked_tasks_token',TOKEN);$('pw').value='';$('login').hidden=true;adminLoad()})
  .catch(function(){$('lmsg').textContent='הכניסה נכשלה'})});
$('out').addEventListener('click',function(){TOKEN=null;localStorage.removeItem('alhamoked_tasks_token');location.reload()});

function start(){
  msg('');$('boot').hidden=true;$('view').hidden=false;
  if(FULL){$('newb').hidden=false;$('farch').hidden=false;$('pchips').hidden=false;
    var people=[{n:'',l:'הכל'},{n:'__me',l:'לא משויך'}].slice(0,1).concat(DATA.team.filter(function(m){return m.active!==false}).map(function(m){return {n:m.name,l:m.name}}));
    $('pchips').innerHTML='';
    [{n:'',l:'כולם'}].concat(DATA.team.filter(function(m){return m.active!==false}).map(function(m){return {n:m.name,l:m.name}})).forEach(function(p){
      var b=document.createElement('button');b.type='button';b.className='pc'+(F.person===p.n?' on':'');b.textContent=p.l;
      b.onclick=function(){F.person=p.n;render()};$('pchips').appendChild(b);
    });
  }
  var doms={};DATA.tasks.forEach(function(t){if(t.domain)doms[t.domain]=1});
  $('fd').innerHTML='<option value="">כל התחומים</option>'+Object.keys(doms).sort().map(function(d){return '<option'+(F.domain===d?' selected':'')+'>'+esc(d)+'</option>'}).join('');
  if(DATA.weekly&&DATA.weekly.length){
    $('wk').hidden=false;
    $('wk').innerHTML='<div class="wk-h"><b>השבוע</b><span class="n">מה עומד על השולחן</span></div><div class="wk-grid">'+
      DATA.weekly.map(function(w){return '<div class="wk-i"><span class="w">'+esc(w.when_text||w.when||'')+'</span><span class="t">'+esc(w.what_text||w.what||'')+'</span></div>'}).join('')+'</div>';
  }
  render();
}

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function pillClass(s){return s==='בתהליך'?'p-work':s==='בוצע'?'p-done':s==='עוד לא התחיל'?'p-todo':'p-none'}

function filtered(){
  var out=DATA.tasks.filter(function(t){
    if(!F.arch && t.archived)return false;
    if(F.arch && !t.archived)return false;
    if(F.status && t.status!==F.status)return false;
    if(F.domain && t.domain!==F.domain)return false;
    if(F.urgent && t.tag!=='דחוף')return false;
    if(F.person && (t.owners||[]).indexOf(F.person)<0)return false;
    if(F.q){var hay=[t.title,t.details,t.domain,t.tag,(t.owners||[]).join(' ')].join(' ');if(hay.indexOf(F.q)<0)return false}
    return true;
  });
  out.sort(function(a,b){
    var ua=a.tag==='דחוף'?0:1, ub=b.tag==='דחוף'?0:1;
    if(ua!==ub)return ua-ub;
    var wa=a.status==='בתהליך'?0:1, wb=b.status==='בתהליך'?0:1;
    if(wa!==wb)return wa-wb;
    return (a.sort_order||0)-(b.sort_order||0);
  });
  return out;
}

function render(){
  var L=filtered(),box=$('list');
  if(!L.length){box.innerHTML='<div class="lead" style="text-align:center;padding:30px 0">אין משימות להצגה בסינון הזה</div>';return}
  box.innerHTML=L.map(card).join('');
  [].forEach.call(box.querySelectorAll('[data-open]'),function(b){b.onclick=function(){openPanel(+b.getAttribute('data-open'))}});
  [].forEach.call(box.querySelectorAll('[data-save]'),function(b){b.onclick=function(){saveUpdate(+b.getAttribute('data-save'),b)}});
}

function card(t){
  var owners=(t.owners||[]).map(function(o){return '<span class="ow">'+esc(o)+'</span>'}).join('');
  var meta=[owners];
  if(t.domain)meta.push('<span class="sep2">·</span><span>'+esc(t.domain)+'</span>');
  if(t.due)meta.push('<span class="sep2">·</span><span>עד '+esc(t.due)+'</span>');
  var h='<article class="tk'+(t.tag==='דחוף'?' urgent':'')+'">';
  h+='<div class="tk-h"><h3>'+esc(t.title)+'</h3><span class="pill '+pillClass(t.status)+'">'+esc(t.status||'ללא סטטוס')+'</span>';
  if(t.tag==='דחוף')h+='<span class="tag">דחוף</span>';
  h+='</div><div class="tk-m">'+meta.join('')+'</div>';
  if(t.last_update)h+='<div class="last"><b>'+esc(t.last_update_by||'עדכון')+'</b> · '+esc(t.last_update)+'</div>';
  else h+='<div class="noupd">טרם התקבל עדכון מהצוות</div>';
  if(t.admin_question)h+='<div class="q"><b>שאלה של אדם:</b> '+esc(t.admin_question)+'</div>';
  if(t.admin_note&&!t.admin_question)h+='<div class="q"><b>הערת אדם:</b> '+esc(t.admin_note)+'</div>';
  h+='<div class="upd"><textarea id="u'+t.id+'" placeholder="מה התקדם מאז העדכון האחרון?"></textarea><div class="upd-r">'+
     '<select class="sel" id="s'+t.id+'">'+STATUSES.map(function(s){return '<option'+(s===t.status?' selected':'')+'>'+s+'</option>'}).join('')+'</select>'+
     '<button class="b p" data-save="'+t.id+'" type="button">שמירת עדכון</button>'+
     '<button class="more" data-open="'+t.id+'" type="button">פירוט ועדכונים</button></div></div></article>';
  return h;
}

function saveUpdate(id,btn){
  var note=($('u'+id)||{}).value||'', status=($('s'+id)||{}).value||'';
  if(!note.trim()&&!status){return}
  btn.disabled=true;btn.textContent='שומר…';
  postUpdate(id,status,note).then(function(j){
    if(!j||j.ok===false)throw 0;
    var t=DATA.tasks.filter(function(x){return x.id===id})[0];
    if(t){t.status=status||t.status;if(note.trim()){t.last_update=note.trim();t.last_update_by=ME||'אדם'}t.last_update_at=new Date().toISOString()}
    render();
  }).catch(function(){btn.disabled=false;btn.textContent='שמירת עדכון';alert('השמירה נכשלה, נסו שוב')});
}

function adminPost(id,status,note){
  return api('/rest/v1/alhamoked_task_log',{method:'POST',body:{task_id:id,author:'אדם',status:status,note:note},prefer:'return=minimal'})
    .then(function(){
      var patch={updated_at:new Date().toISOString()};
      if(status)patch.status=status;
      if(note.trim()){patch.last_update=note.trim();patch.last_update_by='אדם';patch.last_update_at=new Date().toISOString()}
      return api('/rest/v1/alhamoked_tasks?id=eq.'+id,{method:'PATCH',body:patch,prefer:'return=minimal'});
    });
}

function postUpdate(id,status,note){
  if(ISADMIN){return adminPost(id,status,note).then(function(r){if(!r.ok)throw 0;return {ok:true}})}
  return rpc('alhamoked_task_post',{p_code:CODE,p_task:id,p_status:status,p_note:note}).then(function(r){if(!r.ok)throw 0;return r.json()});
}
function saveTaskApi(body,id){
  if(ISADMIN){
    return (id?api('/rest/v1/alhamoked_tasks?id=eq.'+id,{method:'PATCH',body:body,prefer:'return=representation'})
             :api('/rest/v1/alhamoked_tasks',{method:'POST',body:body,prefer:'return=representation'})).then(function(r){if(!r.ok)throw 0;return r.json()});
  }
  var t={};for(var k in body)t[k]=body[k];if(id)t.id=id;
  return rpc('alhamoked_task_save',{p_code:CODE,p_task:t}).then(function(r){if(!r.ok)throw 0;return r.json()});
}
function archiveApi(id,arch){
  if(ISADMIN){return api('/rest/v1/alhamoked_tasks?id=eq.'+id,{method:'PATCH',body:{archived:arch,updated_at:new Date().toISOString()},prefer:'return=minimal'}).then(function(r){if(!r.ok)throw 0;return {ok:true}})}
  return rpc('alhamoked_task_archive',{p_code:CODE,p_id:id,p_archived:arch}).then(function(r){if(!r.ok)throw 0;return r.json()});
}
function logApi(id){
  if(ISADMIN)return rpc('alhamoked_task_log_for',{p_task:id});
  return rpc('alhamoked_task_log_code',{p_code:CODE,p_task:id});
}

function openPanel(id){
  var t=DATA.tasks.filter(function(x){return x.id===id})[0];if(!t)return;
  var owners=(t.owners||[]).map(function(o){return '<span class="ow">'+esc(o)+'</span>'}).join('');
  var ck=(t.checklist||[]).map(function(c){return '<label><input type="checkbox">'+esc(c)+'</label>'}).join('');
  var h='<div class="panel"><div class="pnl"><button class="x" type="button">×</button><h2>'+esc(t.title)+'</h2>'+
    '<div class="tk-m">'+owners+(t.domain?'<span class="sep2">·</span><span>'+esc(t.domain)+'</span>':'')+(t.due?'<span class="sep2">·</span><span>עד '+esc(t.due)+'</span>':'')+
    '<span class="pill '+pillClass(t.status)+'">'+esc(t.status||'')+'</span>'+(t.tag?'<span class="pill" style="background:#eef2f3;color:#41555c">'+esc(t.tag)+'</span>':'')+'</div>';
  if(t.details)h+='<div class="det">'+esc(t.details)+'</div>';
  if(ck)h+='<div class="ck">'+ck+'</div>';
  if(t.links)h+='<div class="det"><a href="'+esc(t.links)+'" target="_blank" rel="noopener">קישור</a></div>';
  if(t.admin_note)h+='<div class="q" style="margin-top:12px"><b>הערת אדם:</b> '+esc(t.admin_note)+'</div>';
  if(t.admin_question)h+='<div class="q" style="margin-top:9px"><b>שאלה של אדם:</b> '+esc(t.admin_question)+'</div>';
  h+='<div class="upd"><textarea id="pu" placeholder="מה התקדם מאז העדכון האחרון?"></textarea><div class="upd-r">'+
     '<select class="sel" id="ps">'+STATUSES.map(function(s){return '<option'+(s===t.status?' selected':'')+'>'+s+'</option>'}).join('')+'</select>'+
     '<button class="b p" id="psave" type="button">שמירת עדכון</button></div></div>';
  if(FULL)h+='<div class="log" id="plog"><div class="sech" style="margin-top:0">יומן עדכונים</div><div class="lead">טוען…</div></div>'+
    '<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap"><button class="b" id="pedit" type="button">עריכה</button>'+
    '<button class="b" id="parch" type="button">'+(t.archived?'החזרה מהארכיון':'העברה לארכיון')+'</button></div>';
  h+='</div></div>';
  $('panelWrap').innerHTML=h;
  var wrap=$('panelWrap');
  wrap.querySelector('.x').onclick=function(){wrap.innerHTML=''};
  wrap.querySelector('.panel').onclick=function(e){if(e.target===wrap.querySelector('.panel'))wrap.innerHTML=''};
  $('psave').onclick=function(){var btn=this;btn.disabled=true;
    postUpdate(t.id,$('ps').value,$('pu').value).then(function(j){if(!j||j.ok===false)throw 0;
      t.status=$('ps').value||t.status;if($('pu').value.trim()){t.last_update=$('pu').value.trim();t.last_update_by=ME||'אדם'}
      wrap.innerHTML='';render();
    }).catch(function(){btn.disabled=false;alert('השמירה נכשלה')})};
  if(FULL){
    logApi(t.id).then(function(r){return r.json()}).then(function(j){
      var box=$('plog');if(!box)return;
      var rows=(j&&j.log)||[];
      box.innerHTML='<div class="sech" style="margin-top:0">יומן עדכונים</div>'+(rows.length?rows.map(function(l){
        var d=new Date(l.created_at);var ds=d.toLocaleDateString('he-IL')+' '+d.toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'});
        return '<div class="log-i"><b>'+esc(l.author)+'</b> · '+esc(ds)+(l.status?' · '+esc(l.status):'')+(l.note?' — '+esc(l.note):'')+'</div>'}).join(''):'<div class="lead">אין עדכונים עדיין</div>');
    });
    $('pedit').onclick=function(){editPanel(t)};
    $('parch').onclick=function(){var btn=this;btn.disabled=true;
      archiveApi(t.id,!t.archived).then(function(){t.archived=!t.archived;wrap.innerHTML='';render()}).catch(function(){btn.disabled=false;alert('הפעולה נכשלה')})};
  }
}

function editPanel(t){
  var isNew=!t;
  var tt=t||{title:'',owners:[],status:'עוד לא התחיל',due:'',details:'',admin_note:'',admin_question:'',tag:'',domain:'',links:'',checklist:[],archived:false};
  var teamOpts=DATA.team.map(function(m){return '<option value="'+esc(m.name)+'"'+((tt.owners||[]).indexOf(m.name)>=0?' selected':'')+'>'+esc(m.name)+'</option>'}).join('');
  var h='<div class="panel"><div class="pnl"><button class="x" type="button">×</button><h2>'+(isNew?'משימה חדשה':'עריכת משימה')+'</h2>'+
   '<div class="row" style="margin-top:12px"><div class="fl">משימה<input id="etitle" value="'+esc(tt.title)+'"></div>'+
   '<div class="fl">סטטוס<select id="estatus">'+STATUSES.map(function(s){return '<option'+(s===tt.status?' selected':'')+'>'+s+'</option>'}).join('')+'</select></div></div>'+
   '<div class="row"><div class="fl">אחראים (בחירה מרובה)<select id="eowners" multiple size="4" style="min-height:96px">'+teamOpts+'</select></div>'+
   '<div class="fl">תחום<input id="edomain" value="'+esc(tt.domain||'')+'"></div></div>'+
   '<div class="row"><div class="fl">עד מתי<input id="edue" value="'+esc(tt.due||'')+'"></div>'+
   '<div class="fl">תגית<input id="etag" value="'+esc(tt.tag||'')+'" placeholder="דחוף / לא דחוף"></div></div>'+
   '<div class="fl" style="margin-top:12px">פירוט<textarea id="edetails">'+esc(tt.details||'')+'</textarea></div>'+
   '<div class="fl" style="margin-top:12px">הערת אדם<textarea id="enote">'+esc(tt.admin_note||'')+'</textarea></div>'+
   '<div class="fl" style="margin-top:12px">שאלה של אדם<textarea id="eq">'+esc(tt.admin_question||'')+'</textarea></div>'+
   '<div class="fl" style="margin-top:12px">צ׳קליסט (שורה לכל שלב)<textarea id="eck">'+esc((tt.checklist||[]).join('\n'))+'</textarea></div>'+
   '<div class="fl" style="margin-top:12px">קישור<input id="elinks" value="'+esc(tt.links||'')+'" dir="ltr"></div>'+
   '<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap"><button class="b p" id="esave" type="button">שמירה</button><button class="b" id="ecancel" type="button">ביטול</button></div>'+
   '</div></div>';
  $('panelWrap').innerHTML=h;
  var wrap=$('panelWrap');
  wrap.querySelector('.x').onclick=function(){wrap.innerHTML='';if(!isNew)openPanel(t.id)};
  $('ecancel').onclick=function(){wrap.innerHTML='';if(!isNew)openPanel(t.id)};
  $('esave').onclick=function(){
    var btn=this;btn.disabled=true;
    var owners=[].filter.call($('eowners').options,function(o){return o.selected}).map(function(o){return o.value});
    var body={title:$('etitle').value.trim(),status:$('estatus').value,owners:owners,due:$('edue').value.trim(),domain:$('edomain').value.trim(),
      tag:$('etag').value.trim(),details:$('edetails').value,admin_note:$('enote').value,admin_question:$('eq').value,
      checklist:$('eck').value.split('\n').map(function(s){return s.trim()}).filter(Boolean),links:$('elinks').value.trim(),updated_at:new Date().toISOString()};
    if(!body.title){btn.disabled=false;return alert('צריך שם למשימה')}
    saveTaskApi(body,isNew?null:t.id).then(function(res){
      if(res&&res.ok===false)throw 0;
      var row=Array.isArray(res)?res[0]:(res&&res.task);
      if(isNew){if(row)DATA.tasks.push(row)}else{for(var k in body)t[k]=body[k]}
      wrap.innerHTML='';start();
    }).catch(function(){btn.disabled=false;alert('השמירה נכשלה')});
  };
}
$('newb').addEventListener('click',function(){editPanel(null)});
$('q').addEventListener('input',function(){F.q=this.value.trim();render()});
$('fd').addEventListener('change',function(){F.domain=this.value;render()});
$('fs').addEventListener('change',function(){F.status=this.value;render()});
$('furg').addEventListener('click',function(){F.urgent=!F.urgent;this.classList.toggle('on',F.urgent);render()});
$('farch').addEventListener('click',function(){F.arch=!F.arch;this.classList.toggle('on',F.arch);render()});

window.AlHamokedTasks={start:function(t){TOKEN=t;ISADMIN=true;var lg=$('login');if(lg)lg.hidden=true;$('boot').hidden=true;return adminLoad()},
  isAdmin:function(){return ISADMIN}};
if(!window.ALHAMOKED_TASKS_DEFER){load();}
})();

