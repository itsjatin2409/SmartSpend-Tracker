// Storage module
let editing=null;const key='smartspend-v1';let state;try{state=JSON.parse(localStorage.getItem(key))}catch(e){}if(!state)state={budgets:{[current]:15000},expenses:[['Groceries',2400,'Food'],['Bus pass',850,'Travel'],['Internet',999,'Bills'],['Course materials',1200,'Education'],['Clothing',1800,'Shopping']].map((x,i)=>({id:'demo'+i,desc:x[0],amount:x[1]*100,category:x[2],date:current+'-01'}))};
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch(e){alert('Storage unavailable; changes are temporary.')}}
