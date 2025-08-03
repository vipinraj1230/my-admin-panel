import { useContext, useEffect, useState } from 'react';
import Logo from '../../assets/images/logo_d.jpg'
import patern from '../../assets/images/logo.webp'
import { Button } from '@mui/material';
import { MdEmail } from "react-icons/md";
import { Link } from 'react-router-dom';
import { RiLockPasswordFill } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa6";

import { MyContext } from '../../App';
import googleIcon from '../../assets/images/google_icon.png';



const Login = ()=>{

   
    const [inputIndex, setInputIndex] = useState(null);
     const [isShowPassword,setisShowPassword] = useState(false);
    const context = useContext(MyContext);

    useEffect(()=> {
        context.setisHideSidebarAndHeader(true);
        window.scroll(0,0);

    },[])

    const focusInput = (index)=>{
        setInputIndex(index);
    }



    return(

        <>
        <img src={patern} className='loginPatern'/>
        <section className="loginSection">
                  <div className="loginBox">
                <div className='logo text-center'>
                    <img  src= {Logo} width="60px"/>
                    <h5 className='font-weight-bold'> Login to Hotesh</h5>
                    </div>



                    <div className='wrapper mt-1 card border'>
                        <form>
                            <div className={`form-group mb-3 position-relative 
                                ${inputIndex ===0 && 'focus'}`}>
                                 <span className='icon'><MdEmail /></span>
                               
                               
                                <input type='text' className='form-control' placeholder='enter your email' onFocus={()=>focusInput(0)}
                                
                                onBlur={()=>setInputIndex(null)}/>
                            </div>

                            <div className={`form-group mb-3 position-relative 
                                ${inputIndex ===1 && 'focus'}`}>
                                 <span className='icon'><RiLockPasswordFill /></span>
                                <input type={`${isShowPassword===true?'text':'password'}`}   className='form-control' placeholder='enter your password'
                                 onFocus={()=>focusInput(1)}
                               onBlur={()=>setInputIndex(null)}/>
                               <span className='toggleshowPassword' onClick={()=>setisShowPassword(!isShowPassword)}>
                                {
                                    isShowPassword===true ? <FaEye/> :<FaRegEyeSlash/>
                                }
                                </span>
                            </div>

                            <div className='form-group'>
                                <Button className="btn-blue btn-lg w-100 btn-big">Sign In</Button>
                            </div>
                            
                            <div className='form-group text-center'>
                                
                                <Link to={'/forgot-password'} className='link'>FORGOT PASSWORD</Link>


                                <div className='d-flex align-items-center justify-content-center or mt-2 mb-2'>
                                    <span className='line'></span>
                                     <span className='txt'>or</span>
                                      <span className='line'></span>
                                </div>

                                <Button variant="outlined"  
                                className='w-100 btn-lg loginWithGoogle'>  
                                <img src={googleIcon} width="25px"/> &nbsp; Sign In with Google
                                </Button>
                            </div>
                        </form>
                    </div>

                    <div className='wrapper mt-2 card border footer p-2'>
                        <span className='text-center'>
                            Don't have an account?
                            <Link to={'/signUp'} className='link color ml-2'>
                            Register
                            </Link>
                        </span>
                    </div>
                   

                </div>
            

        </section>
        </>

    )
}
export default Login;