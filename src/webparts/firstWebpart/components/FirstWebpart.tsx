import * as React from 'react';
import styles from './FirstWebpart.module.scss';
import type { IFirstWebpartProps } from './IFirstWebpartProps';
import { escape } from '@microsoft/sp-lodash-subset';
import BasicForm from '../ChildComponent/FluentUiForm';

const  FirstWebpart:React.FC<IFirstWebpartProps>=(props)=>{
  return(
    <>
    <p> hellow to spfx.....</p>
    <BasicForm />

    </>
  )
}

export default  FirstWebpart;