
const alertList = document.querySelectorAll('.alert');

const number = document.querySelector('#number');
const balance = document.querySelector('#balance');
const show = document.querySelector('#show');
const description = document.querySelector('#DescriptionTransfer')
const transferIn = document.querySelector('#numberTransfer')
const button = document.querySelector('#button');
const tbody = document.querySelector('#tbody');
const namePerson = document.querySelector('#nameOfPerson');
const selectedForm = document.querySelector('.form-select');
const moneyTransferOut = document.querySelector('#numberTransferOut');
const buttonTransferOut = document.querySelector('#buttonTransferOut')
console.log(alertList)

// logic
show.src ='./images/hide.png'
let balanceValue = 12.50

//values

balance.innerText = balanceValue.toFixed(2);
let currentDate = new Date();
let dateString = currentDate.toLocaleDateString();
let showNumber = true;
number.innerText = 'XXXXXXX2233'

function hideOrNot() {
    if (showNumber) {
        show.src = './images/view.png'
        number.innerText = '23524352233';
        showNumber = false
    } else if (!showNumber) {
        show.src = './images/hide.png'
        number.innerText = 'XXXXXXX2233';
        showNumber = true
    };
};

function closeAlert(e) {
    e.target.classList.toggle('check');
}

function deposit() {
    const descriptionWanted = description.value;
    const moneyTransferIn = transferIn.value;

    if (descriptionWanted !== '' && moneyTransferIn) {
        let newBalance = balanceValue + Number(moneyTransferIn);
        balanceValue = newBalance;
        balance.innerText = balanceValue.toFixed(2);

        let tr = document.createElement('tr');
        tr.classList.add('data');
        tr.innerHTML = `
            <th scope="row" class="date">${dateString}</th>
            <td class="desc">
            Completed.. <br/> ${descriptionWanted}
            </td>
            <td class="total positive">+$${moneyTransferIn}</td>
        `
        tbody.prepend(tr)
        document.querySelector('#alert1').classList.add('check')
        description.value = '';
        transferIn.value = '';
        console.log(balance)
    } else {
        description.value = '';
        transferIn.value = '';
        return;
    }
};

function transferOut() {
    const nameWanted = namePerson.value;
    const typeOfAccount = selectedForm.value;
    const money = moneyTransferOut.value;
    if (nameWanted && typeOfAccount && money) {
        balanceValue = balanceValue - Number(money);
        balance.innerText = balanceValue.toFixed(2);

        let tr = document.createElement('tr');
        tr.classList.add('data');
        let heading = document.createElement('th');
        heading.scope = 'row';
        heading.classList.add('date');
        heading.innerText = `${dateString}`;
        let data1 = document.createElement('td');
        data1.classList.add('desc');
        data1.innerHTML = `Completed.. <br/> ${typeOfAccount} transfer to: ${nameWanted}`;
        let data2 = document.createElement('td');
        data2.classList.add('total', 'negative');
        data2.innerHTML = `-$${money}`
        tr.appendChild(heading);
        tr.appendChild(data1);
        tr.appendChild(data2);
        tbody.prepend(tr);
        document.querySelector('#alert2').classList.add('check')
        namePerson.value = '';
        selectedForm.value = '';
        moneyTransferOut.value = '';
        console.log(balance)

    } else {
        namePerson.value = '';
        selectedForm.value = '';
        moneyTransferOut.value = ''
        return 
    }
}


for (let i = 0; i < alertList.length; i++) {
    alertList[i].addEventListener('click', closeAlert)
};



show.addEventListener('click', hideOrNot);
button.addEventListener('click', deposit);
buttonTransferOut.addEventListener('click', transferOut )