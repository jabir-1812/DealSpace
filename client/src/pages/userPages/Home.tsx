import React from 'react'

import Header from '../../components/Header';
import {BlackButton} from '../../components/Button/Button';
import { useAppSelector } from '../../store/hooks';

export default function Home() {
    const userData=useAppSelector((state)=>state.auth.userData)
  return (
    <div>
        <Header/>
        <div>
            content
        </div>
        <div className='flex justify-center'>
            <BlackButton>see all deals</BlackButton>
        </div>
        {userData ? <p>{userData.email&& userData.email} {userData._id} </p> : "no user Data"}
    </div>
  )
}
