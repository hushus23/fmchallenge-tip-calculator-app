// let tip = null;

// function setTip(value) {
//     if (value === 'custom') {
//         document.getElementById ('custom-tip').style.display = 'block';
//         tip = parseFloat(document.getElementById('custom-tip').value) || null;
//     } else {
//         document.getElementById('custom-tip').style.display = 'none';
//         tip = value;
//         updateCalculation();
//     }
// }
let tip = null;

function setTip(value) {
  tip = parseFloat(value);
  updateCalculation();
}

document.getElementById('custom-tip').addEventListener('input', function () {
  const customValue = parseFloat(this.value);
  if (!isNaN(customValue)) {
    tip = customValue;
    updateCalculation();
  }
});

function updateCalculation() {
    const bill = parseFloat(document.getElementById('bill').value);
    const people = parseInt(document.getElementById('people').value);
    const customTipInput = document.getElementById('custom-charge');

    if (document.getElementById('custom-tip').style.display === 'block') {
        tip = parseFloat(customTipInput.value);
    }

    if (isNaN(bill) || isNaN(tip) || isNaN(people) || people <= 0) {
        // document.getElementById('result').innerHTML ='Please enter valid number!';
        // document.getElementById('amount-tip').textContent = 'Please enter valid number!';
        // document.getElementById('total-price').textContent = 'Please enter valid number!';
        return;
    }

    const tipAmount = bill * (tip / 100);
    const totalAmount = bill + tipAmount;

    const tipPerPerson = tipAmount / people;
    const totalPerPerson = totalAmount / people;

    // document.getElementById('result').innerHTML = `
    // <div id="amount-person">
    //   <h3>Tip Amount</h3>
    //   <p>/ person</p>
    //   <h1 id="amount-tip">$${tipPerPerson.toFixed(2)}</h1>
    // </div>
    // <div id="total-person">
    //   <h3> Total</h3>
    //   <p>/ person</p>
    //   <h1 id="total-price">$${totalPerPerson.toFixed(2)}</h1>
    // </div>`;
    document.getElementById('amount-tip').textContent = `$${tipPerPerson.toFixed(2)}`;
    document.getElementById('total-price').textContent = `$${totalPerPerson.toFixed(2)}`;
}

function resetCalculator() {
    location.reload();
//   document.getElementById('bill').value = '';
//   document.getElementById('custom-tip').value = '';
//   document.getElementById('custom-tip').style.display = 'none';
//   document.getElementById('people').value = '';
//   document.getElementById('result').textContent = '';
//   tip = null;
}

document.getElementById('bill').addEventListener('input', updateCalculation);
document.getElementById('custom-tip').addEventListener('input', updateCalculation);
document.getElementById('people').addEventListener('input', updateCalculation);
