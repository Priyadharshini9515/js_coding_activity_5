let myArray=[1,2,3,4,5,6,7,8,9,10,11,12]
let newList;
function filterArray(){
    newList= myArray.filter(isEvenCallBack)
    console.log(newList)
}
function isEvenCallBack(a){
 
  return a % 2==0;
}
filterArray()
