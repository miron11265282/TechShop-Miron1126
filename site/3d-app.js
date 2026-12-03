// Works without 3D: keyboard navigation, live versions from GitHub, download for your system.
(function(){
var secs=function(){return [].slice.call(document.querySelectorAll('.ch,.end'))};
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function cur(){var y=scrollY+innerHeight*.5,k=0;secs().forEach(function(s,i){if(s.offsetTop<=y)k=i});return k}
function go(k){var s=secs();k=Math.max(0,Math.min(s.length-1,k));s[k].scrollIntoView({behavior:rm?'auto':'smooth'})}
addEventListener('keydown',function(e){if(e.target.closest&&e.target.closest('input,textarea'))return;
 if(e.key==='ArrowDown'||e.key==='PageDown'||e.key==='j'){e.preventDefault();go(cur()+1)}
 else if(e.key==='ArrowUp'||e.key==='PageUp'||e.key==='k'){e.preventDefault();go(cur()-1)}
 else if(e.key==='Home'){e.preventDefault();go(0)}else if(e.key==='End'){e.preventDefault();go(secs().length-1)}});

var ua=navigator.userAgent,os=/Android/i.test(ua)?'android':/iPhone|iPad|iPod/i.test(ua)?'ios':/Mac/i.test(ua)?'mac':/Win/i.test(ua)?'win':/Linux/i.test(ua)?'linux':'';
var osName={win:'Windows',mac:'Mac',linux:'Linux',android:'Android',ios:'iPhone'}[os];
var pick={win:/setup.*\.exe$|\.exe$|windows.*\.zip$/i,mac:/\.dmg$|mac.*\.zip$|macos.*\.zip$/i,linux:/\.appimage$|\.deb$|linux.*\.zip$/i,android:/\.apk$|android.*\.zip$/i,ios:/\.ipa$/i};
function ago(d){var n=Math.round((Date.now()-new Date(d))/864e5);return n<1?'сегодня':n===1?'вчера':n<5?n+' дня назад':n<21?n+' дней назад':new Date(d).toLocaleDateString('ru-RU',{day:'numeric',month:'long'})}
var cache={};try{cache=JSON.parse(sessionStorage.getItem('rel')||'{}')}catch(e){}
document.querySelectorAll('.ver').forEach(function(v){var repo=v.dataset.repo,btn=document.querySelector('.dl[data-repo="'+repo+'"]');
 function apply(r){if(!r||!r.tag_name)return;v.textContent='Версия '+r.tag_name.replace(/^v/,'')+', обновлено '+ago(r.published_at);
  if(os&&btn){var a=(r.assets||[]).filter(function(x){return pick[os].test(x.name)})[0];if(a){btn.href=a.browser_download_url;btn.textContent='Скачать для '+osName}}}
 if(cache[repo])return apply(cache[repo]);
 fetch('https://api.github.com/repos/miron11265282/'+repo+'/releases/latest').then(function(r){return r.ok?r.json():null}).then(function(r){if(!r)return;cache[repo]={tag_name:r.tag_name,published_at:r.published_at,assets:(r.assets||[]).map(function(a){return{name:a.name,size:a.size,browser_download_url:a.browser_download_url}})};try{sessionStorage.setItem('rel',JSON.stringify(cache))}catch(e){}apply(cache[repo])}).catch(function(){})});
// install block: mark the visitor's system, refresh links from the latest release
document.querySelectorAll('.get').forEach(function(g){var me=g.querySelector('li[data-os="'+os+'"]');if(me)me.classList.add('me');
 var repo=g.dataset.repo;function upd(r){if(!r||!r.assets)return;g.querySelectorAll('a[data-re]').forEach(function(a){var re=new RegExp(a.dataset.re,'i'),c=r.assets.filter(function(x){return re.test(x.name)&&!/\.blockmap$|\.yml$/.test(x.name)}),cur=a.getAttribute('href').split('/').pop(),hit=c.filter(function(x){return x.name===cur})[0];
  if(!hit&&c.length){var li=a.closest('li'),sp=li.querySelector('.gl span');a.href=c[0].browser_download_url;if(sp)sp.textContent=c[0].name+(c[0].size>1048576?', '+Math.round(c[0].size/1048576)+' МБ':'')}})}
 if(cache[repo])upd(cache[repo]);else setTimeout(function(){upd(cache[repo])},4000)});
})();
