import { useEffect, useState } from "react"
import Batchnavbar from "./Batchnavbar"
import axios from 'axios'

function Correctionbatch(){

    const[listCoursetype,setlistCoursetype]=useState([])
    const [listBatchType,setlistBatchType]=useState()
    const [CorBatch,setCorBatch]=useState({
        CorBatchCourseList:'',
        CorBatchList:''
    })

    const onchcourseList=(event)=>{
        const {name,value}=event.target
        setCorBatch(prevdata=>({
            ...prevdata,[name]:value
        }))

        // axios.post("http://localhost:5001/getstudentData")
    }

    useEffect(()=>{
        axios.post("http://localhost:5001/listCoursetypes")
        .then((res)=>{
            setlistCoursetype(res.data.result)
            // console.log(res.data.result);
        })
    },[])
    useEffect(()=>{
         axios.post('http://localhost:5001/getBatchlist')
        .then((res)=>{
            setlistBatchType(res.data.result)
            // console.log(res.data.result);
            
        })
    },[])

    return(
        <div>
            <Batchnavbar/>
            <div className="flex justify-evenly">
                {
                    listCoursetype &&
                    <div className="flex flex-col">
                        <label className="labelfield"  >Course List</label>
                        <select name="CorBatchCourseList" className="bg-white/80  inputfield " value={CorBatch.CorBatchCourseList} onChange={onchcourseList} >
                            <option>--Select the course --</option>
                            {
                                listCoursetype.map((item,index)=>(
                                    <option key={index} value={item.course_name}>{item.course_name}</option>
                                ))
                            }
                        </select>
                    </div>
                }
                {
                    listBatchType && listBatchType.length>0 &&(
                        <div className="flex flex-col">
                            <label className="labelfield"  >Batch&nbsp;List</label>
                            <select name="CorBatchList" className="bg-white/80  inputfield" value={CorBatch.CorBatchList} onChange={onchcourseList} >

                                <option  >--  Select the course --</option>
                                {
                                    listBatchType.map((item, index) => (
                                        <option key={index} value={item.batchcode}>
                                            {item.batchcode} - {item.faculty} - {item.dayorder}
                                        </option>
                                    ))
                                }
                            </select>
                        </div>
                    )
                }
            </div>
        </div>
    )
}
export default Correctionbatch