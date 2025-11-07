import { useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom';
import Batchnavbar from './Batchnavbar'

import axios from "axios"

function Batchallocation (){

    const [courseList,setcourseList]           =useState()
    const [studentable,setstudentable]         =useState()
    const [batchdetails,setbatchdetails]       =useState()
    const [selectedRows, setSelectedRows]      =useState([])
    const navi =useNavigate()
    let Batchcode=''
    
    const [Batch,setBatch]=useState({
        Bacourse:'',
        Badetail:'',
        checkpoint:'',
        Basdate:''
    })

    useEffect(()=>{       
         axios.post('http://localhost:5001/getcourselist') 
     .then((res)=>{
        setcourseList(res.data.result) 
        // console.log(res.data.result);
     })  
     
        axios.post('http://localhost:5001/getBatchdetails')
        .then((res)=>{
            setbatchdetails(res.data.result)
            // console.log(res.data.result);
        })

    },[])

// Add batchcode when Badetail changes
useEffect(() => {
  if (Batch.Badetail) {
    setSelectedRows(prevSelected =>
      prevSelected.map(row => ({
        ...row,
        batchcode: Batch.Badetail
      }))
    );
  }
}, [Batch.Badetail]);


// Add startdate when Basdate changes
useEffect(() => {
  if (Batch.Basdate) {
    setSelectedRows(prevSelected =>
      prevSelected.map(row => ({
        ...row,
        startdate: Batch.Basdate
      })) 
    );
  }
}, [Batch.Basdate]);



        const checkedevent = (event,item) => {
            if (event.target.checked) {
                // Add to selectedRows
                setSelectedRows((prevSelected) => [...prevSelected, item]);
                // console.log(SelectedRows);
                
            } else {
                // Remove from selectedRows
                setSelectedRows((prevSelected) =>
                prevSelected.filter((row) => row.enqno !== item.enqno)
                );
            }

        }


    const BatchHandle=(event)=>{      
        // console.log(event.target.value);
        
        const{name,value}=event.target
        setBatch(prevData=>({
            ...prevData,[name]:value
        }))

        let selectedname=event.target.value;

        axios.post('http://localhost:5001/getstudentdetails',{selectedname})
        .then((res)=>{
            setstudentable(res.data.result)
            // console.log(res.data.result);
            
        })
    }

    const listbatchdetails = (e) => {
         Batchcode=e.target.value
        //  console.log(`the code is ${Batchcode}`);
         
        const { name, value } = e.target;
        setBatch(prev => ({
            ...prev,
            [name]: value
          }));
    
          axios.post('http://localhost:5001/getBatchdate',{Batchcode})
          .then((res)=>{
            const result = res.data.result;

      if (result && result.length > 0) {
        const datendays = result[0].startdate;
        const formattedDate = new Date(datendays).toISOString().split('T')[0];

        setBatch(prev => ({
          ...prev,
          Basdate: formattedDate
        }));
      } else {
        console.warn("No start date found in response");
      }
    })
    .catch((error) => {
      console.error("Error fetching batch date:", error);
    });
            
    };

    const AssignHandle=(event,i)=>{
        event.preventDefault();
        // console.log(selectedRows);
        

        axios.post('http://localhost:5001/Registerbatch',{selectedRows})
        .then((res)=>{
            if(res.data.status===200){
                setInterval(() => {
                    alert('Registered Successfully')
                    window.location.reload()
                }, 2000);
            }
            else{
                alert('Registeres Failed')
            }
        })

    }
    

    return(
        <div>
            
            <Batchnavbar/>
                <section className="flex w-full mt-10 justify-around items-end">
                <div className="flex flex-col">
                {
                    courseList &&
                    <>
                        <label className="labelfield"  >course&nbsp;List</label>
                        <select name="Bacourse" className="inputfield bg-white" value={Batch.Bacourse}  onChange={BatchHandle} >

                            <option  >--  Select the course --</option>
                            {
                               courseList.map((item,index)=>(
                                    <option key={index} value={item.course_name}>{item.course_name}</option>
                               ))
                            }
                        </select>
                    </>
                }
            </div>
            <div  className="flex flex-col">
                {
                    batchdetails && batchdetails.length>0 &&(
                        <>
                            <label className="labelfield"  >Batch&nbsp;List</label>
                            <select name="Badetail" className="inputfield bg-white" value={Batch.Badetail} onChange={listbatchdetails} >

                                <option  >--  Select the course --</option>
                                {
                                    batchdetails.map((item, index) => (
                                        <option key={index} value={item.batchcode}>
                                            {item.batchcode} - {item.faculty} - {item.dayorder}
                                        </option>
                                    ))
                                }
                            </select>
                        </>
                    )
                }
                </div>

               <div className="flex flex-col">
                <label>Starting&nbsp;Date</label>
                 <input  className="inputfield bg-white" disabled type="date" name="Basdate"  value={Batch?.Basdate || ""} onChange={(e) => setBatch({ ...Batch, basdate: e.target.value })} />
               </div>

                <div className=" w-[15%] flex justify-between" >
                    <button onClick={AssignHandle} className="bg-blue-500 py-2 px-4 rounded text-white hover:bg-blue-600 hover:cursor-pointer">
                        Assign
                    </button>
                    {/* <button onClick={backtoselection} className="bg-gray-500 py-2 px-4 rounded text-white hover:bg-gray-600 hover:cursor-pointer" >Back</button> */}
                </div>
            </section>
            <div className="flex justify-center" >
                {
                    studentable && studentable.length > 0 && (
                        <table className="table-auto border-collapse border mt-5 w-[90%] text-center border-black">
                        <thead>
                            <tr>
                                <th className="border bg-gray-400/80 border-black px-2 py-1">Check</th>
                            {
                                Object.keys(studentable[0]).map((key) => (
                                <th  className="border bg-gray-400/80 border-black px-2 py-1" key={key}>{key.toUpperCase()}</th>
                                ))
                            }
                            </tr>
                        </thead>
                        <tbody>
                            {
                            studentable.map((item, index) => (
                                <tr key={index}>
                                    <td className="border-collapse border border-black "><input type="checkbox" onChange={(e) => checkedevent(e, item)}/></td>
                                {
                                    Object.keys(item).map((key) => (
                                    <td  className="border border-black px-2 py-1" key={key}>{item[key]}</td>
                                    ))
                                }
                                </tr>
                            ))
                            }
                        </tbody>
                        </table>
                    )
                    }

            </div>
        </div>
    )
}
export default Batchallocation