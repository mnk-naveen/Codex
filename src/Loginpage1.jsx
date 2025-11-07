
function Loginpage1(){


    let username=JSON.parse(localStorage.getItem('username'))
    
    return(
        <div>
            {
                username &&
                <h1>{username}</h1>
            }
        </div>
    )
}
export default Loginpage1