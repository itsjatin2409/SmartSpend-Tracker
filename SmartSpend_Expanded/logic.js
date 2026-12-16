const SmartSpend={
summary(items,budget){let total=0,groups={};for(const x of items){total+=x.amount;groups[x.category]=(groups[x.category]||0)+x.amount}return {total,remaining:budget-total,groups}},
select(items,q,category,sort){return items.filter(x=>x.desc.toLowerCase().includes(q.trim().toLowerCase())&&(category==='All'||x.category===category)).sort((a,b)=>sort==='amount'?b.amount-a.amount:b.date.localeCompare(a.date))},
valid(x,categories){return !!x.desc&&Number.isSafeInteger(x.amount)&&x.amount>0&&x.amount<=10000000000&&categories.includes(x.category)&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&!isNaN(Date.parse(x.date))&&new Date(x.date).toISOString().slice(0,10)===x.date},
csv(items){const quote=v=>'"'+String(v).replace(/^[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"';return ['Date,Description,Category,Amount INR',...items.map(x=>[x.date,x.desc,x.category,(x.amount/100).toFixed(2)].map(quote).join(','))].join('\r\n')}
};if(typeof module!=='undefined')module.exports=SmartSpend;
