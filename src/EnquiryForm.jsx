import axios from "axios";
import { useEffect, useState } from "react";
import Batchnavbar from "./Batchnavbar";

function Enquiryform() {

  const[packagename,setpackagename]=useState()
  const[degreename,setdegreename]=useState()
  const[currentdegree,setCurrentDegree]=useState('')
  const [referenceSection,setreferenceSection]=useState('')

    const today = new Date().toISOString().split('T')[0];


  useEffect(()=>{
        axios.post("http://localhost:5001/packageData")
        .then((res)=>{
          setpackagename(res.data.result)
        })
    },[]);

    useEffect(() => {
  if (!currentdegree) return;
  console.log(currentdegree);
  axios.post('http://localhost:5001/getCourse',{currentdegree})
  .then((res)=>{
    setcoursedetails(res.data)
  })

}, [currentdegree]);
  
  useEffect(()=>{
    
    setTimeout(() => {
      axios.post('http://localhost:5001/getReference')
    .then((res)=>{
      
      setreferenceSection(res.data.result)
    })
    }, );
  },[])


    const[coursedetails,setcoursedetails]=useState()

  const[forminput,setforminput]=useState({
    enqdate:'',enqid:'',enqname:'',enqemail:'',enqmobileno:'', enqadd:'',enqgender:'',
    enqparentname:'',enqparentmobile:'',enqparentocc:'',enqedu:'',enqdeg:'',enqcourse:'',enqyop:'',enqclgname:'',enqcando:'',enqcoi:'',
    enqsor:'',enqfee:'',enqoff:'',enqnfup:'',enqcounsellourname:'',enqdemofname:'',enqdemodate:'',enqdemode:''
  })

  const getCourse=(event)=>{
  const selectedDegree = event.target.value;

  setforminput(prev => ({
    ...prev,
    enqdeg: selectedDegree
  }));
  setCurrentDegree(selectedDegree);
    
  }

  const getdegrees=(event)=>{
    setforminput({
      ...forminput,enqedu:event.target.value
    })
    var edudeg;
    var enqdeg=event.target.value
    if(enqdeg=='Bachelors Degree'){
      edudeg='UG'
    }
    else if(enqdeg=='Masters Degree'){
      edudeg='PG'
    }
    else if (enqdeg=='SSLC'){
      edudeg='SSLC'
    }
    else if(enqdeg=='HSC'){
      edudeg='HSC'
    }
    else if(enqdeg=='Diploma'){
      edudeg='Diploma'
    }
    else if(enqdeg=='Doctorate / Ph.D'){
      edudeg='Doctorate'
    }

    axios.post('http://localhost:5001/getDegreeNames',{edudeg:edudeg})
    .then((res)=>{
        setdegreename(res.data.result)
        
    })
  }

  const FormData=(event)=>{
    const{name,value}=event.target
    setforminput(prevdata=>({
      ...prevdata,[name]:value
    }))
  }

  const submitHandle=(event)=>{
    console.log(forminput.enqsor);
    
    event.preventDefault()
    axios.post("http://localhost:5001/SubmitEnquiry",forminput)
    .then((res)=>{
      alert("inserted Successfully")
    })
    .catch((error)=>{
      alert('error in insert query ',error.message)
    })
    
  }

  return (
    <div>
      <Batchnavbar/>
        <form onSubmit={submitHandle} method="POST"> 
          <h1 className="mb-5 text-center text-3xl">ENQUIRY FORM</h1>

      {/* enquiry details */}
     
       <h4 className="text-2xl sectionHead">Enquiry&nbsp;Detail</h4>
     <section className="flex flex-col  sm:w-[100%] sm:flex-col items-center md:w-[100%] md:flex-row  justify-evenly">

        <div className="flex w-[100%] md:w-[50%] sm:w-[50%] flex-col justify-evenly items-center">
          <div className="flex w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield">Enquiry&nbsp;date</label>
            <input name="enqdate"  value={forminput.enqdate} onChange={FormData} className="bg-white/80  inputfield "  type="date"/>
          </div>
        </div>

        <div className=" w-[100%] md:w-[50%]  sm:w-[50%] flex flex-col justify-evenly items-center">
          <div className="flex w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield">Enquiry&nbsp;Id</label>
            <input name="enqid" value={forminput.enqid} onChange={FormData} placeholder="EJD250815" className="bg-white/80  inputfield" disabled type="text"/>
          </div>  
        </div>
      </section>

      {/* personal Details */}
      
        <h4 className="text-2xl mt-5  sectionHead">Personal Detail</h4>
      <section className="flex flex-col  sm:w-[100%] sm:flex-col items-center md:w-[100%] md:flex-row  justify-evenly">

        <div className="flex w-[100%] md:w-[50%] sm:w-[50%] flex-col justify-evenly items-center">

          <div className="flex w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield">Name</label>
            <input name="enqname" value={forminput.name} onChange={FormData} className="bg-white/80  inputfield   "type="text"placeholder="Full Name"/>
          </div>
          <div className="flex  w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield">email</label>
            <input name="enqemail" value={forminput.enqemail} onChange={FormData} className="bg-white/80 inputfield  "type="text" placeholder="Email@gmail.com"/>
          </div>
          <div className="flex w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield">mobileno</label>
            <input name="enqmobileno" value={forminput.enqmobileno} onChange={FormData} className="bg-white/80 inputfield  " type="text" placeholder="Mobile No" />
          </div>
          <div className="flex md:w-[75%] sm:w-[75%] w-[75%] flex-col">
            <label className="labelfield">address</label>
            <textarea name="enqadd" value={forminput.enqadd} onChange={FormData}
              className="bg-white/80 inputfield  "
              type="text"
              placeholder="Address"
            />
          </div>
        </div>
        <div className=" w-[100%] md:w-[50%]  sm:w-[50%] flex flex-col justify-evenly items-center">
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Gender</label>
            <select name="enqgender" value={forminput.enqgender} onChange={FormData} className="bg-white/80 inputfield">
              <option defaultValue='-'>--Select Gender--</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="others">Others</option>
            </select>
          </div>
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Parent&nbsp;name</label>
            <input name="enqparentname" value={forminput.enqparentname} onChange={FormData}
              type="text"
              className="bg-white/80 inputfield  "
              placeholder="Full Name"
            />
          </div>
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Parent&nbsp;MobileNo</label>
            <input name="enqparentmobile" value={forminput.enqparentmobile} onChange={FormData}
              type="text"
              className="bg-white/80 inputfield  "
              placeholder="Mobile No"
            />
          </div>
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Parent&nbsp;Occupation</label>
            <input name="enqparentocc" value={forminput.enqparentocc} onChange={FormData}
              type="text"
              className="bg-white/80 inputfield  "
              placeholder="Occupation"
            />
          </div>
        </div>
      </section>

      {/* educational Details */}

        <h4 className="text-2xl mt-5  sectionHead">Educational Details</h4>
      <section className="flex flex-col  sm:w-[100%] sm:flex-col items-center md:w-[100%] md:flex-row  justify-evenly">

        <div className="flex w-[100%] md:w-[50%] sm:w-[50%] flex-col justify-evenly items-center">

          <div className="flex  w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield" >Educational&nbsp;Qualification&nbsp;</label>
              <select name="enqedu" value={forminput.enqedu} onChange={getdegrees} className="inputfield bg-white/80" >
                <option  value="opt1">--Select the qualification --</option>
                <option value="SSLC">SSLC</option>
                <option value="HSC">HSC</option>
                <option value="Diploma">Diploma</option>
                <option value="Bachelors Degree">Bachelor's Degree</option>
                <option value="Masters Degree">Master's Degree</option>
                <option value="Doctorate / Ph.D">Doctorate / Ph.D</option>
                <option value="other">Other</option>
              </select>
          </div>
          <div className="flex w-[75%] md:w-[75%] sm:w-[75%] flex-col">
                   {
                    degreename && 
                      <>
                      <label className="labelfield"  >Degree</label>
                     <select name="enqdeg" value={forminput.enqdeg}  onChange={getCourse} className="inputfield bg-white/80">
                      <option disabled  value="" >--Select Degree--</option>
                      {
                        degreename.map((item,index)=>(
                          <option  key={index} value={item.degree}>{item.degree}</option>
                        ))
                      }
                    </select>
                      </>
                   }
          </div>
          <div className="flex md:w-[75%] sm:w-[75%] w-[75%] flex-col">

            {/* course */}
                    {
                      coursedetails && 
                      <>
                        <label  className="labelfield">Course</label>
                      <select name="enqcourse" value={forminput.enqcourse} onChange={FormData}
                     className="inputfield bg-white/80">
                      <option disabled  value="">--Select Course--</option>
                      {
                        coursedetails.map((item,index)=>(
                          <option key={index} value={item.course}>{item.course}</option>
                        ))
                      }
                    </select>
                      </>
                    }
          </div>
        </div>
        <div className=" w-[100%] md:w-[50%]  sm:w-[50%] flex flex-col justify-evenly items-center">
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Year&nbsp;of&nbsp;passing</label>
            <input type="date" name="enqyop" value={forminput.enqyop} onChange={FormData} className="inputfield bg-white/80" />
          </div>
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">College&nbsp;name</label>
            <input name="enqclgname" value={forminput.enqclgname} onChange={FormData}
              type="text"
              className="bg-white/80 inputfield  "
              placeholder="University / Autonomous"
            />
          </div>
          
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Canditate&nbsp;Occupation</label>
            <input name="enqcando" value={forminput.enqcando} onChange={FormData}
              type="text"
              className="bg-white/80 inputfield  "
              placeholder="Occupation"
            />
          </div>
        </div>
      </section> 
      {/* others details      */}

        <h4 className="text-2xl mt-5  sectionHead">Other&nbsp;Details</h4>
      <section className="flex flex-col  sm:w-[100%] sm:flex-col items-center md:w-[100%] md:flex-row  justify-evenly">

        <div className="flex w-[100%] md:w-[50%] sm:w-[50%] flex-col justify-evenly items-center">

          <div className="flex w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield">Course&nbsp;of&nbsp;Interest</label>
            {
              packagename &&
              <>
                  <select name="enqcoi" className="bg-white/80  inputfield" value={forminput.enqcoi} onChange={FormData} >
                    <option value=''  disabled  >-- Select the course --</option>
                    {
                        packagename.map((item, index) => (
                        <option key={index} value={item.course_name}>
                            {item.course_name}
                        </option>
                        ))
                    }
                  </select>
              </>
            }
          </div>
          <div className="flex  w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield">Source&nbsp;of&nbsp;Reference</label>
            {
                referenceSection &&
                <>
                  <select name="enqsor" value={forminput.enqsor} onChange={FormData} className="bg-white/80 inputfield">
                    <option disabled value=''>-- Select the Reference --</option>
                    {
                      referenceSection.map((item, index) => (
                        <option key={index} value={item.reference}>
                          {item.reference}
                        </option>
                      ))
                    }
                  </select>
                </>
            }
          </div>
          <div className="flex w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield">Commited&nbsp;Fee</label>
            <input name="enqfee" value={forminput.enqfee} onChange={FormData} className="bg-white/80 inputfield  " type="text" placeholder="Commited fees in Ruppess" />
          </div>
          <div className="flex w-[75%] md:w-[75%] sm:w-[75%] flex-col">
            <label className="labelfield">Offers</label>
            <input name="enqoff" value={forminput.enqoff} onChange={FormData} className="bg-white/80 inputfield  " type="text" placeholder="Offer in percentage" />
          </div>
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Next&nbsp;followup</label>
            <input name="enqnfup" value={forminput.enqnfup} onChange={FormData}
              type="date"
              className="bg-white/80 inputfield  "
            />
          </div>
         
        </div>
        <div className=" w-[100%] md:w-[50%]  sm:w-[50%] flex flex-col justify-evenly items-center">
          
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Counsellour&nbsp;name</label>
            <input name="enqcounsellourname" value={forminput.enqcounsellourname} onChange={FormData}
              type="text"
              className="bg-white/80 inputfield  "
              placeholder="Counsellour Name"
            />
          </div>
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Demo&nbsp;faculty&nbsp;name</label>
            <input name="enqdemofname" value={forminput.enqdemofname} onChange={FormData}
              type="text"
              className="bg-white/80 inputfield  "
              placeholder="Faculty Name"
            />
          </div>
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Demo&nbsp;date</label>
            <input name="enqdemodate" value={forminput.enqdemodate} onChange={FormData}
              type="date"
              className="bg-white/80 inputfield  "
            />
          </div>
          <div className="flex flex-col w-[75%] md:w-[75%] sm:w-[75%]">
            <label className="labelfield">Demo&nbsp;mode</label>
            <select className="bg-white/80 inputfield  "  name="enqdemode" value={forminput.enqdemode} onChange={FormData}>
              <option disabled value="">-- Select the Demo Mode --</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
        </div>
       
      </section>

     <div className="w-full text-center">
       <button className="text-center text-white rounded my-10 cursor-pointer shadow-xl hover:bg-orange-500 bg-orange-400 px-4 py-1">Submit</button>
     </div>
        </form>
    </div>
  );
}
export default Enquiryform;
