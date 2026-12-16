// Format module
const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(n/100);function options(el,values){values.forEach(v=>el.add(new Option(v,v)))}options($('category'),categories);options($('filter'),['All',...categories]);$('month').value=current;$('date').value=localDate;
