// Config module
const $=id=>document.getElementById(id), categories=['Food','Travel','Shopping','Bills','Education','Other'];const today=new Date(), localDate=new Date(today-today.getTimezoneOffset()*60000).toISOString().slice(0,10), current=localDate.slice(0,7);
