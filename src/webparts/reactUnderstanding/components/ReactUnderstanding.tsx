import * as React from 'react';
import styles from './ReactUnderstanding.module.scss';
import type { IReactUnderstandingProps } from './IReactUnderstandingProps';
import { escape } from '@microsoft/sp-lodash-subset';
import ReactForm from './ChildComponentReact/ReactForm';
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
  return(
    <>
    <p className={styles.p}>I am functional component in spfx.....</p>
    <ReactForm />

    </>
  )
}
export default ReactUnderstanding;