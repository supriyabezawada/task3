function convertNumber(){
    const num=parseInt(document.getElementById("input1").value);
    const format=parseInt(document.getElementById("formatselect").value);
    const resultDiv=parseInt(document.getElementById("result").value);

    if(isNaN(num)){
        resultDiv.innerText="Please enter a valid number";
        resultDiv.style.color="red";
        return;
    }
    let result="";
    if(format=="octal"){
        result=num.toString(8);
    }else if(format==="hex"){
   result=num.toString(16).toUpperCase();
    }
    resultDiv.style.color="green";
    resultDiv.innerText=`converted Value:${result}`;


}