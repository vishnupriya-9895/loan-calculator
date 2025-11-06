const loanca =()=>{
     // Get input values
    // console.log("chage")
    let amount=document.getElementById("inp1").value
    console.log(amount)
    let intrest=document.getElementById("inp2").value
    console.log(intrest)
    let months=document.getElementById("inp3").value
    console.log(months)

    //intrest=p*intrest*time/100
let intrestto=(amount*(intrest*0.01))/months  
//(10001 * (10.3 * 0.01)) / 12
     monthlypayment=(amount/months+intrestto).toFixed(2)
     document.getElementById("payment").innerHTML=`Monthly payment:${monthlypayment}`
}
