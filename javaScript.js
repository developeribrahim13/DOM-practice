// tk add korar karsaji

document.getElementById('tk-add-korar-button')
.addEventListener('click', function(event){
    event.preventDefault();
    const amountAdd = parseFloat(document.getElementById('amount-add').value);
    const pinAdd = document.getElementById('pin-add').value;
    if(pinAdd !== '123')
    {
        alert('invalid pin! please try again.');
    }
    else{
        const totalBallance = parseFloat(document.getElementById('ballance').innerText);
        document.getElementById('ballance').innerText = totalBallance + amountAdd;
        alert(amountAdd + ' TK added successfully!');
    }
    document.getElementById('amount-add').value = '';
    document.getElementById('pin-add').value = '';
});


// tk uthanor telesmoti
document.getElementById('tk-uthanor-button').addEventListener('click',function(event){
    event.preventDefault();
    const CashoutAmountAdd = parseFloat(document.getElementById('cashout-amount-add').value);
    const CashoutPinAdd = document.getElementById('cashout-pin-add').value;
    if(CashoutPinAdd !== '123')
    {
        // eta holo alert er bikolpo... er jonno head tag er vitor SweetAler2 cdn kora lage..
        Swal.fire({
            icon: "error",
            title: "Oops.....",
            text: "Invalid PIN! Please try again."
        });
    }
    else{
        const totalBallance = parseFloat(document.getElementById('ballance').innerText);
        if(totalBallance<CashoutAmountAdd)
        {
            alert("you don't have enough ballance!");
        }
        else{
        document.getElementById('ballance').innerText = totalBallance - CashoutAmountAdd;
        alert(CashoutAmountAdd + ' TK cash out successfully!');
        }
    }
    document.getElementById('cashout-amount-add').value = '';
    document.getElementById('cashout-pin-add').value = '';
});






// cash out button click korar telesmoti

document.getElementById('cash-out-button').addEventListener('click', function(){
    document.getElementById('cash-out-set').classList.remove('hidden');
    document.getElementById('tk-add-set').classList.add('hidden');
});


// add money button click korar telesmoti

document.getElementById('add-money-button')
.addEventListener('click',function(){
    document.getElementById('tk-add-set').classList.remove('hidden');
    document.getElementById('cash-out-set').classList.add('hidden');
});

