
function printSeries(start,end){
    for(i=start;i<=end;i++){
        console.log(i)
    }
}

function largestNum(n1=0,n2,n3=60){
    if(n1>n2 && n1>n3)
    console.log(n1)
    else if(n2>n1 && n2>n3)
    console.log(n2)
    else 
    console.log(n3)
}


function largestNum(num){
     largest = num[0]
     for(i=0;i<num.length;i++){
        if(num[i]>largest ){
            largest = num[i]
        }
     }
     console.log(largest)
}


numbers = [20,55,45,80,100]
largestNum(20,30,45)

















