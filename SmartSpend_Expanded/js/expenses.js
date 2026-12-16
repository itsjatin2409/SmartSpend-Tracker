// Expenses module
$('expenseForm').onsubmit=e=>{e.preventDefault();let x={id:editing||Date.now().toString(36)+Math.random().toString(36).slice(2),desc:$('desc').value.trim(),amount:Math.round(Number($('amount').value)*100),category:$('category').value,date:$('date').value};
if(!SmartSpend.valid(x,categories)){alert('Enter a valid expense.');return}state.expenses=state.expenses.filter(y=>y.id!==x.id);state.expenses.push(x);$('month').value=x.date.slice(0,7);save();reset();render()};

