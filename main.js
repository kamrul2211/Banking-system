function addDeposite() {
  let getDepo = document.getElementById('getDeposite').innerText;
  let getData = document.getElementById('getData').value;

  document.getElementById('getDeposite').innerText =
    parseInt(getDepo) + parseInt(getData);

  document.getElementById('getData').value = ''
  document.getElementById('getAmount').innerText = parseInt(getDepo) + parseInt(getData);




}

function addWithdraw(){
 let getValue = document.getElementById('getValue').value;
 
 let get = document.getElementById('getWithdraw').innerText

 let getAmount = document.getElementById('getAmount').innerText
 
 document.getElementById('getWithdraw').innerText =  parseInt(getValue) + parseInt(get) ;
 document.getElementById('getAmount').innerText= parseInt(getAmount) - parseInt(getValue);
 document.getElementById('getData').value = ''
 document.getElementById('getValue').value = ''
 alert('Successfully Withdraw')

}