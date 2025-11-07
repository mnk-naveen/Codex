import { useEffect, useState } from "react";
import axios from "axios";
import Batchnavbar from "./Batchnavbar";

function Registration() {
  const [packagename, setpackagename] = useState();
  const [enqidlist, setenqidlist] = useState();
  const [resOfregVal, setresOfregVal] = useState();
  // const [fetchregid,setfetchregid]=useState();

  useEffect(() => {
    axios.post("http://localhost:5001/enqidlist").then((res) => {
      // console.log(res.data.result);

      setenqidlist(res.data.result);
    });

    axios.post("http://localhost:5001/packageData").then((res) => {
      // console.log(res.data.result);

      setpackagename(res.data.result);
    });
  }, []);

  const [reginput, setreginput] = useState({
    regenqid: "",
    regid: "",
    regcourse: "",
    regfee: "",
    regpaymentdate: "",
    reginitpayment: "",
    regpaymode: "",
    regpaytype: "",
  });

  const registerHandle = (event) => {
    event.preventDefault();
    console.log(reginput);
    
    axios
      .post("http://localhost:5001/registerFormHandle", reginput)
      .then((res) => {
       if(res.data.result===200){
        alert('Register Successfully')
       }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  const regData = (event) => {
    const { name, value } = event.target;
    setreginput((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  var regno = 0;

  const idUpdate = (event) => {
    const { name, value } = event.target;
    setreginput((prevdata) => ({
      ...prevdata,
      [name]: value,
    }));

    regno = event.target.value;

    axios
      .post("http://localhost:5001/generateID", { regno: regno })
      .then((res) => {
        setresOfregVal(res.data.result);
        // setfetchregid(res.data.result)
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div>
      <Batchnavbar/>
      <h1 className="text-2xl text-center mt-5">Registration&nbsp;Form</h1>
      <form onSubmit={registerHandle}>
        <h4 className="text-2xl my-3 sectionHead">Registration&nbsp;Detail</h4>
        <section className="flex sm:w-[100%] sm:flex-col md:w-[100%] md:flex-row">
          {/* id section */}

          <div className="flex w-[100%] flex-col  md:w-[75%] sm:w-[50%] lg:w-full justify-evenly items-center">
            <div className="flex w-[75%] md:w-[75%] sm:w-[75%] lg:w-[75%] flex-col">
              <label className="labelfield">register&nbsp;Id</label>
              <input
                disabled
                placeholder={resOfregVal}
                name="regid"
                value={reginput.regid}
                onChange={regData}
                className="bg-white/80  inputfield"
                type="text"
              />
            </div>

            {/* course details */}
            <div className="flex w-[75%] md:w-[75%] sm:w-[75%] lg:w-[75%] flex-col">
              {packagename && (
                <>
                  <label className="labelfield">Course&nbsp;Name</label>
                  <select
                    name="regcourse"
                    value={reginput.regcourse}
                    onChange={regData}
                    className="bg-white/80  inputfield "
                  >
                    <option disabled value="">
                      --select the course --
                    </option>
                    {packagename.map((item, index) => (
                      <option key={index} value={item.course_name}>
                        {item.course_name}
                      </option>
                    ))}
                  </select>
                </>
              )}
            </div>
          </div>

          <div className="flex w-[100%] flex-col  md:w-[75%] sm:w-[50%] lg:w-full justify-evenly items-center">
            <div className="flex w-[75%] md:w-[75%] sm:w-[75%] lg:w-[75%] flex-col">
              {enqidlist && (
                <>
                  <label htmlFor="">Enquiry&nbsp;Id</label>
                  <select
                    name="regenqid"
                    value={reginput.regenqid}
                    onChange={idUpdate}
                    className="bg-white/80  inputfield "
                  >
                    <option disabled>-- Select the EnquiryID --</option>
                    {enqidlist.map((item, index) => (
                      <option value={item.enq_id} key={index}>
                        {item.enq_id}
                      </option>
                    ))}
                  </select>
                </>
              )}
            </div>

            <div className="flex w-[75%] md:w-[75%] sm:w-[75%] lg:w-[75%] flex-col">
              <label htmlFor="">Commited&nbsp;Fee</label>
              <input
                placeholder="60,000.00"
                type="text"
                name="regfee"
                value={reginput.regfee}
                onChange={regData}
                className="bg-white/80  inputfield "
              />
            </div>
          </div>
        </section>

        <h4 className="text-2xl my-5 sectionHead">Payment&nbsp;Details</h4>
        <section className="flex sm:w-[100%] sm:flex-col md:w-[100%] md:flex-row">
          <div className="flex w-[100%] flex-col  md:w-[75%] sm:w-[50%] lg:w-full justify-evenly items-center">
            <div className="flex w-[75%] md:w-[75%] sm:w-[75%] lg:w-[75%] flex-col">
              <label className="labelfield">Initial&nbsp;Payment</label>
              <input
                className="bg-white/80  inputfield"
                type="text"
                name="reginitpayment"
                value={reginput.reginitpayment}
                onChange={regData}
              />
            </div>

            <div className="flex w-[75%] md:w-[75%] sm:w-[75%] lg:w-[75%] flex-col">
              <label className="labelfield">Payment&nbsp;Date</label>
              <input
                className="bg-white/80  inputfield"
                type="date"
                name="regpaymentdate"
                value={reginput.regpaymentdate}
                onChange={regData}
              />
            </div>
          </div>
          <div className="flex w-[100%] flex-col  md:w-[75%] sm:w-[50%] lg:w-full justify-evenly items-center">
            <div className="flex w-[75%] md:w-[75%] sm:w-[75%] lg:w-[75%] flex-col">
              <label htmlFor="">Payment&nbsp;Type</label>
              <select
                className="bg-white/80  inputfield "
                name="regpaytype"
                value={reginput.regpaytype}
                onChange={regData}
              >
                <option disabled>--select the payment Type --</option>
                <option value="parsel">parsal</option>
                <option value="lumpsom">lumpsom</option>
              </select>
            </div>
            <div className="flex w-[75%] md:w-[75%] sm:w-[75%] lg:w-[75%] flex-col">
              <label htmlFor="">Payment&nbsp;Mode</label>
              <select
                className="bg-white/80  inputfield "
                name="regpaymode"
                value={reginput.regpaymode}
                onChange={regData}
              >
                <option disabled>--select the payment Mode--</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </div>
          </div>
        </section>
        <div className="flex justify-center items-end h-[100px]">
          <button className="bg-blue-500 py-2 px-4 rounded text-white hover:bg-blue-600 hover:cursor-pointer">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
export default Registration;
