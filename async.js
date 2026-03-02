/*
//console.log("code 1 ");
//setTimeout(() => {
  //console.log("fahhhhh");
//}, 5000);
//console.log("code 2 ");
///setTimeout(() => {
  //onsole.log("this is delayed");
//}, 3000);
//console.log("code 3 ");
//console.log("code 4 ");
//console.log("code 5 ");

//function sum(a,b){
    //return a+b;
//}

//function another(a,b,x){
  //  const m=x(a,b);
    //console.log({m});
//}
*/



function getdata(id,getnextdata){
    setTimeout(() => {
        console.log("data ", id);
        if(getnextdata){
            getnextdata();
        }
    }, 3000);
}
getdata(1,()=>{getdata(2)})
