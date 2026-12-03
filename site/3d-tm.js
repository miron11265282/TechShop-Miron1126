// TechShop time machine: the year slider drives the 3D monitor.
(function(){
const PC=[
[1995,'Intel Pentium 75 МГц','8 МБ EDO','S3 Trio64 (2D)','HDD 540 МБ','Windows 95','ЭЛТ 14"',4500,'Phoenix BIOS 4.0  Release 6.0','Memory Test: 8192K OK','Detecting IDE Primary Master... QUANTUM 540A','Starting Windows 95...'],
[1997,'Intel Pentium MMX 200','32 МБ SDRAM','3dfx Voodoo (3D!)','HDD 2,1 ГБ','Windows 95 OSR2','ЭЛТ 15"',9000,'Award Modular BIOS v4.51PG','Memory Test: 32768K OK','3Dfx Voodoo Graphics detected','Starting Windows 95...'],
[1999,'Intel Pentium III 500','128 МБ PC100','NVIDIA RIVA TNT2','HDD 10 ГБ','Windows 98 SE','ЭЛТ 17"',30000,'Award Medallion BIOS v6.0','Memory Test: 131072K OK','CD-ROM: 48x detected','Starting Windows 98...'],
[2001,'AMD Athlon XP 1800+','256 МБ DDR','GeForce2 MX','HDD 40 ГБ','Windows XP','ЭЛТ 17"',25000,'AMI BIOS (C)2001','Memory Test: 262144K OK','AGP 4x enabled','Windows XP Professional'],
[2004,'Intel Pentium 4 3,0 ГГц HT','512 МБ DDR','Radeon 9600','HDD 120 ГБ SATA','Windows XP SP2','ЖК 17"',28000,'Phoenix-Award BIOS v6.00PG','Memory Test: 524288K OK','Hyper-Threading: Enabled','Windows XP Professional'],
[2007,'Intel Core 2 Duo E6600','2 ГБ DDR2','GeForce 8800 GTS','HDD 320 ГБ','Windows Vista','ЖК 20" широкий',35000,'AMI BIOS v2.61','DDR2-800 Dual Channel','PCI-E x16 GeForce 8800','Windows Vista Home Premium'],
[2010,'Intel Core i5-750','4 ГБ DDR3','Radeon HD 5770','HDD 1 ТБ','Windows 7','Full HD 22"',32000,'AMI BIOS v2.80','DDR3-1333 Dual Channel','AHCI mode','Starting Windows'],
[2013,'Intel Core i5-4670K','8 ГБ DDR3','GeForce GTX 760','SSD 128 ГБ + HDD 1 ТБ','Windows 8.1','Full HD 24"',40000,'UEFI BIOS (C) 2013','Fast Boot: Enabled','SSD: Samsung 840 EVO','Windows 8.1'],
[2016,'Intel Core i5-6600K','16 ГБ DDR4','GeForce GTX 1060','SSD 250 ГБ + HDD 2 ТБ','Windows 10','Full HD 144 Гц',55000,'UEFI (C) 2016','DDR4-2400 XMP','NVMe: not found','Windows 10'],
[2019,'AMD Ryzen 5 3600','16 ГБ DDR4','GeForce RTX 2060','NVMe 500 ГБ','Windows 10','QHD 27"',70000,'UEFI (C) 2019','DDR4-3200 XMP','NVMe: 500 GB','Windows 10'],
[2021,'Intel Core i5-12400','16 ГБ DDR4','GeForce RTX 3060','NVMe 1 ТБ','Windows 11','QHD 165 Гц',110000,'UEFI (C) 2021','TPM 2.0: Enabled','Secure Boot: On','Windows 11'],
[2024,'AMD Ryzen 7 7800X3D','32 ГБ DDR5','GeForce RTX 4070','NVMe 2 ТБ Gen4','Windows 11','QHD OLED',160000,'UEFI (C) 2024','DDR5-6000 EXPO','Resizable BAR: On','Windows 11'],
[2026,'Ryzen 9 нового поколения','64 ГБ DDR5','GeForce RTX 50-й серии','NVMe 4 ТБ Gen5','Windows 11','4K 240 Гц OLED',250000,'UEFI (C) 2026','DDR5-8000','Wi-Fi 7 · USB4','Небоскрёб miron1126 приветствует!']];
var L=['Процессор','Память','Видео','Диск','Система','Монитор'];
function row(y){var r=PC[0];PC.forEach(function(p){if(p[0]<=y)r=p});return r}
var c=document.createElement('canvas');c.width=1024;c.height=768;var x=c.getContext('2d');window.WCANVAS=c;
var ys=document.getElementById('ys'),out=document.getElementById('tmo'),t0=0,cur=null;
function draw(){var y=+ys.value,r=row(y),p=Math.min(1,(performance.now()-t0)/900);
 var modern=y>=2013;x.fillStyle=modern?'#0b1a2e':'#000';x.fillRect(0,0,1024,768);
 x.font='600 30px "PT Mono",monospace';x.fillStyle=modern?'#cfe3ff':'#c8c8c8';
 var lines=[r[8],'(C) '+r[0]+' miron1126 TechShop','',r[1],r[9],r[10],'',r[2]+', '+r[4]],n=Math.floor(p*lines.length*1.2);
 lines.slice(0,n).forEach(function(s,i){x.fillText(s,56,90+i*52)});
 if(p>=1){x.fillStyle=modern?'#5aa0ff':'#fff';x.font='700 34px "PT Mono",monospace';x.fillText(r[11]+(Math.floor(performance.now()/450)%2?' _':''),56,640)}
 x.fillStyle='#F2700C';x.font='800 120px Unbounded';x.textAlign='right';x.globalAlpha=.9;x.fillText(y,980,150);x.textAlign='left';x.globalAlpha=1;
 window.WDIRTY=1;requestAnimationFrame(draw)}
function show(){var y=+ys.value,r=row(y);if(r!==cur){cur=r;t0=performance.now()}
 out.innerHTML='<div class="tmy">'+y+'</div><dl>'+L.map(function(l,i){return '<dt>'+l+'</dt><dd>'+r[i+1]+'</dd>'}).join('')+'</dl><p class="tmp">Около '+r[7].toLocaleString('ru-RU')+' ₽ за обычную сборку '+r[0]+' года</p>'}
ys.oninput=show;show();requestAnimationFrame(draw);
// guess the year
var qq=document.getElementById('qq'),qo=document.getElementById('qo'),sc=0;
function quiz(){var r=PC[Math.random()*PC.length|0],k=[1,3,4][Math.random()*3|0];qq.textContent=L[k-1]+': '+r[k]+'. Какой это год?';
 var o=[r[0]];while(o.length<4){var y=PC[Math.random()*PC.length|0][0];if(o.indexOf(y)<0)o.push(y)}o.sort();qo.innerHTML='';
 o.forEach(function(y){var b=document.createElement('button');b.className='b';b.textContent=y;b.onclick=function(){if(qo.dataset.d)return;qo.dataset.d=1;var ok=y===r[0];sc=ok?sc+1:0;b.className='b '+(ok?'dark':'');qq.textContent=(ok?'Верно! Серия: '+sc+'. ':'Нет, это '+r[0]+' год. ')+'Следующий вопрос через секунду.';setTimeout(function(){delete qo.dataset.d;quiz()},1300)};qo.appendChild(b)})}
quiz();
})();
