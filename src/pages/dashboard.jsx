import React from 'react'
import { userAccount } from '../database';

function Dashboard() {

  return (
  <div className='border w-fit m-auto mt-39 rounded-2xl contain-content'>
    <div className='flex'>  
      <img
        className="avatar"
        src={userAccount[0].imageUrl}
        alt={'Photo of ' + userAccount[0].name}
        style={{
          width: userAccount[0].imageSize,
          height: userAccount[0].imageSize,
         
        }}
      />
   
    if  {
      
    }   

      <div className='p-4'>
        <h1 className='font-bold text-3xl'>{userAccount[0].name}</h1>
        {userAccount[0].hasStudentPaidFees }
    </div>
  </div>
</div>
  );
}

export default Dashboard;