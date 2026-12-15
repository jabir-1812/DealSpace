import React from 'react'

import Header from '../../components/Header';
import {BlackButton} from '../../components/Button/Button';

export default function Home() {
  return (
    <div>
        <Header/>
        <div>
            content
        </div>
        <div className='flex justify-center'>
            <BlackButton>see all deals</BlackButton>
        </div>
        
    </div>
  )
}
