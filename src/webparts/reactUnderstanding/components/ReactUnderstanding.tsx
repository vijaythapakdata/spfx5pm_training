import * as React from 'react';
import styles from './ReactUnderstanding.module.scss';
import type { IReactUnderstandingProps } from './IReactUnderstandingProps';
import { escape } from '@microsoft/sp-lodash-subset';
import ReactForm from './ChildComponentReact/ReactForm';
import UseStateHooks from './ReactHooks/UseStateHook';
import UseEffectHooks from './ReactHooks/UseEffectHooks';
import UseCallbackHooks from './ReactHooks/UseCallbackHooks';
import UseMemoHooks from './ReactHooks/UseMemoHooks';
const ReactUnderstanding:React.FC<IReactUnderstandingProps>=(props)=>{

  //const -> const is constant variable which can not be reassign after decalaring  means it is non -volatile
  const a=5;
  console.log(a);

  //let -> let is a variable which can be reassign after decalaring  means it is volatile
let b=20;
console.log(b); // 20

b=40;
console.log(b);//40
//data type in react
let string_var="vijay"
console.log(string_var);

//array
let array_var=[1,23,45,6]
console.log(array_var);
//boolean
let boolean_var=true;
console.log(boolean_var);
//object
let object_var={name:"vijay",age:30}
console.log(object_var);

// foreach loop
let fruits=["Apple","Banana","Mango","Grapes","Papaya"];
fruits.forEach((a)=>{
  console.log(a);
});


//For loop

for(let i=0;i<fruits.length;i++){
  console.log("-----",fruits[i]);
};
//while loop
let i=0;
while(i<fruits.length){
  console.log("+++++",fruits[i]);
  i++;
}
//do while loop
let j=0;
do{
  console.log("*****",fruits[j]);
  j++;
}
while(j<fruits.length);

//conditional stattement
// switch case 
let day =3;
let dayname="";
switch(day){
  case 1:
    dayname="Sunday";
    break;
  case 2:
    dayname="Monday";
    break;
  case 3:
    dayname="Tuesday";
    break;
  case 4:
    dayname="Wednesday";
    break;
  case 5:
    dayname="Thursday";
    break;
  case 6:
    dayname="Friday";
    break;
  case 7:
    dayname="Saturday";
    break;
  default:
    dayname="Invalid Day";
}
console.log(dayname);

//function 
const compareFunc=()=>{
  let age=25;
  if(age>=18){
    return "You are eligible for voting";
  }
  else{
    return "You are not eligible for voting";
  }
}
  return(
    <>
    <p className={styles.p}>I am functional component in spfx.....</p>
    <ReactForm />
{/* map */}
{fruits.map((fruit,index)=>{

  return <p key={index}>{fruit}</p>
})}
{/* calling function */}
{compareFunc()}

{/* hooks */}
<hr/>
<UseStateHooks/>
<hr/>
<p>I am useEffect hook</p>
<UseEffectHooks/>
<hr/>
<p>I am useCallback hook</p>

<UseCallbackHooks/>

<hr/>
<p>I am usememo hook</p>
<UseMemoHooks/>
    </>
  )
}
export default ReactUnderstanding;