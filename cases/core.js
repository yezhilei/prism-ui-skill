/* 两个版本使用同一组输入约束、价格与示例数据。 */
'use strict';
const $=s=>document.querySelector(s),form=$('form'),site=document.body.dataset.site;
const money=n=>'¥'+n.toLocaleString('en-US'),num=s=>Number($(s).value);
const cart=new Map(),chosen=new Set();
const sold=new Set(['A3','A4','A8','B2','B5','B6','C3','C4','C10','D7','E1','E6','E7','F9']);
const rows=Array.from({length:30},(_,i)=>{
 const orders=[83,98,137,105,140,118,97,110,138,145,117,160,173,125,92,117,142,208,189,144,167,150,181,141,189,201,186,198,232,253][i];
 return {date:'06/'+String(i+1).padStart(2,'0'),orders,sales:orders*(105+(i*37)%67)}
});
function dataset(){return rows.slice(-num('#period'))}
function chart(){
 const data=dataset(),metric=$('#metric').value,values=data.map(d=>d[metric]),peak=Math.max(...values);
 const sales=data.reduce((n,d)=>n+d.sales,0),orders=data.reduce((n,d)=>n+d.orders,0);
 $('#stats').innerHTML=`<div>成交额 <b>${money(sales)}</b></div><div>订单 <b>${orders.toLocaleString('en-US')}</b></div><div>客单价 <b>${money(Math.round(sales/orders))}</b></div>`;
 const points=values.map((v,i)=>[i*796/(values.length-1)+2,233-210*v/peak]);
 const path='M'+points.map(x=>x.join(' ')).join(' L');
 $('#graph').innerHTML=`<defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stop-color="currentColor" stop-opacity=".32"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>${[30,80,130,180,230].map(y=>'<path stroke="currentColor" opacity=".16" d="M0 '+y+'h800"/>').join('')}<path d="${path} L798 236 H2 Z" fill="url(#area)"/><path d="${path}" fill="none" stroke="currentColor" stroke-width="3"/><circle id="point" fill="currentColor" r="6"/>`;
 $('#day').max=data.length-1;$('#day').value=data.length-1;
 $('#day').oninput=()=>{
  const i=num('#day'),d=data[i];$('#point').setAttribute('cx',points[i][0]);$('#point').setAttribute('cy',points[i][1]);
  $('#daily').textContent=d.date+' · '+(metric==='sales'?money(d.sales):d.orders+' 单');
  $('#day').setAttribute('aria-valuetext',$('#daily').textContent)
 };$('#day').oninput()
}
function summary(text){$('#summary').textContent=text;$('#clear').hidden=!text}
function redraw(){
 if(site==='relay'){chart();return}
 let price,detail;
 if(site==='fold'){
   price=num('#pack')*num('#qty');detail=$('#pack').selectedOptions[0].text+' · '+$('#grind').value;
 }else if(site==='vela'){
   const date=$('#date').valueAsDate;
   if(!date||!$('#date').validity.valid){$('#cost').textContent='请选择有效的入住日期';return}
   date.setUTCDate(date.getUTCDate()+num('#nights'));
   price=(1280+180*Math.max(0,num('#guests')-2))*num('#nights');
   detail=$('#date').value+' → '+date.toISOString().slice(0,10)+' · '+num('#guests')+' 人';
 }else{
   price=[...chosen].reduce((sum,id)=>sum+(id[0]<'D'?320:240),0);
   detail=[...chosen].join(' · ')||'尚未选座';
   $('#submit').disabled=!chosen.size;
   for(const b of document.querySelectorAll('#seats button')){
    const picked=chosen.has(b.textContent);
    b.setAttribute('aria-pressed',picked);
    b.disabled=sold.has(b.textContent)||(!picked&&chosen.size>=4)
   }
 }
 $('#cost').textContent=(site==='fold'?'':detail+'　')+money(price);
 return {price,detail}
}
if(site==='vela'){
 const now=new Date();now.setMinutes(now.getMinutes()-now.getTimezoneOffset());
 $('#date').min=now.toISOString().slice(0,10);now.setUTCDate(now.getUTCDate()+1);$('#date').value=now.toISOString().slice(0,10)
}
if(site==='phase'){
 for(const row of 'ABCDEF')for(let i=1;i<=10;i++){
   const b=document.createElement('button'),id=row+i;b.type='button';b.textContent=id;
   b.dataset.zone=row<'D'?'front':'rear';
   b.ariaLabel=id+' '+(sold.has(id)?'已售':money(row<'D'?320:240));
   if(sold.has(id))b.className='sold';
   b.onclick=()=>{chosen.has(id)?chosen.delete(id):chosen.add(id);summary('');redraw()};
   $('#seats').append(b)
 }
}
form.onchange=e=>{if(e.target.id==='day')return;if(site==='vela')summary('');redraw()};
if(site!=='relay')$('#clear').onclick=()=>{cart.clear();summary('')};
form.onsubmit=e=>{
 e.preventDefault();
 if(site==='relay'){
  const data=dataset(),a=document.createElement('a');
  const url=URL.createObjectURL(new Blob(['\uFEFF日期,成交额,订单数\r\n'+data.map(d=>[d.date,d.sales,d.orders].join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  a.href=url;a.download='relay-'+data.length+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);return
 }
 const {price,detail}=redraw();
 if(site==='fold'){
  const item=cart.get(detail)||{qty:0,cost:0};item.qty+=num('#qty');item.cost+=price;cart.set(detail,item);
  summary([...cart].map(([key,v])=>key+' × '+v.qty).join('\n')+'\n购物袋合计 '+money([...cart.values()].reduce((n,v)=>n+v.cost,0)))
 }else if(site==='phase'){if(chosen.size)summary('模拟票根 · PHASE 01\n'+detail+'\n'+money(price)+' · 仅供演示')}
 else summary('试订摘要 · 雾湖木屋\n'+detail+'\n共 '+num('#nights')+' 晚 · '+money(price)+' · 未实际预订')
};
redraw();
