import { Link } from 'react-router-dom'

function Batchnavbar(){
    return(
        <div className='flex justify-center bg-gradient-to-r from-green-400  to-green-700 '>
            <nav  className=" w-[90%] flex items-center justify-between ">
               <h1 className='text-4xl text-green-900 font-semibold py-2' >CODE X</h1>
               <div className='text-white gap-[50px] flex justify-around'>
                    <Link className='hover:text-gray-300' to='/Enquiryform'>Enquiry&nbsp;Form</Link>
                    <Link className='hover:text-gray-300' to='/Registration'>Registration&nbsp;Form</Link>
                    <Link className='hover:text-gray-300' to='/Batchallocation'>Batch&nbsp;Allocation</Link>
                    <Link className='hover:text-gray-300' to='/Correctionbatch'>Correction&nbsp;Batch</Link>
               </div>
            </nav>
        </div>
    )
}
export default Batchnavbar