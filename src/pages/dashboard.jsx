import React from 'react'
import { userAccount } from '../database';

function Dashboard() {

  return (
  <div className=' shadow-3xl mt-[21%] w-fit m-auto mt-39 rounded-lg contain-content'>
    <div className='flex shadow-3xl'>  
      <img
        className=" w-2"
        src={userAccount[2].imageUrl}
        alt={'Photo of ' + userAccount[2].name}
        style={{
          width: userAccount[2].imageSize,
          height: userAccount[2].imageSize,
         
        }}
      />
   
    

      <div className='p-4'>
        <h1 className='font-bold text-3xl'>{userAccount[2].name}</h1>
        {userAccount[2].hasStudentPaidFees }
    </div>
  </div>
</div>
  );
}

export default Dashboard;