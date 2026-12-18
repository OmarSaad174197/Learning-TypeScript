function Multiply(num:number,num2:number, num3?:number):number{
  return num3? num*num2*num3 : num*num2
}
console.log(`The Result is  ${Multiply(5,6,7)}`);


