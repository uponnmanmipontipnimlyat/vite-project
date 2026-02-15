import React from 'react'
import { userAccount, phones } from '../database';

function Dashboard() {

  return (
  <div className="  w-fit m-auto mt-39 rounded-lg contain-content rounded-lg shadow-2xl mt-[21%] bg-blue">
    <div className='flex shadow-3xl'>  
      <img
        className=" w-2"
        src="pontip.jpg"
        alt={'Photo of ' + userAccount[0].name}
        style={{
          width: userAccount[0].imageSize,
          height: userAccount[0].imageSize,
         
        }}
      />
   
    

      <div className='p-4'>
        <h1 className='font-bold text-3xl'>{userAccount[0].name}</h1>
        {!userAccount[0].hasStudentPaidFees && (
          <div> You are yet to pay school fees</div>
        )}
    </div>
  </div>

  <div className='p-4 w-lvh m-auto'>
    <h2 className='font-bold text-4xl p-4'>Phones</h2>
    <ul className='flex gap-4 w-fit'>
      {
        phones.map(phone => {
          return (
            <li key={phone.id} className="rounded-lg contain-content shadow-2xl p-2 flex flex-col justify-between">
              <img className='size-52 rounded-lg'
                src={phone.image}
                alt={phone.title}
              />
              <div className=' flex flex-col gap-2 rounded-lg'>
                <h3 className='font-bold'>{phone.title}</h3>
                <p className='flex flex-1'>{phone.description.substring(0, 120)}....</p>
              </div>
              <div className='p-1 rounded-lg cursor-pointer bg-black text-white font-500 text-center'  >
                Read More
              </div>
            </li>
            
          );
        })
      }
    </ul>
  </div>
</div>
  );
}

export default Dashboard;