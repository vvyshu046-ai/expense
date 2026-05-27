const form = document.getElementById('transaction-form');
const balance = document.getElementById('balance');
const income = document.getElementById('income');
const expense = document.getElementById('expense');
const list = document.getElementById('list');

let totalIncome = 0;
let totalExpense = 0;

form.addEventListener('submit', function(e){
  e.preventDefault();

  const text = document.getElementById('text').value;
  const amount = parseInt(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

  const li = document.createElement('li');
  li.innerText = `${text} : ₹${amount}`;
  list.appendChild(li);

  if(type === 'income'){
    totalIncome += amount;
  }else{
    totalExpense += amount;
  }

  income.innerText = `₹${totalIncome}`;
  expense.innerText = `₹${totalExpense}`;
  balance.innerText = `₹${totalIncome - totalExpense}`;

  form.reset();
});