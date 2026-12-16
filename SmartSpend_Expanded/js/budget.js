// Budget module
$('saveBudget').onclick=()=>{let n=Number($('budget').value);if(!Number.isFinite(n)||n<0||n>100000000){alert('Invalid budget');return}state.budgets[$('month').value]=Math.round(n*100);save();render()};

