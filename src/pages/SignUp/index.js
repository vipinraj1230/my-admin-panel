import { useContext, useEffect, useState } from 'react';
import Logo from '../../assets/images/logo_d.jpg'
import patern from '../../assets/images/logo.webp'

import { MdEmail } from "react-icons/md";
import { Link } from 'react-router-dom';
import { RiLockPasswordFill } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa6";
import { FaUserCircle } from "react-icons/fa";
import { IoShieldCheckmark } from "react-icons/io5";
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { FaHome } from "react-icons/fa";

import { MyContext } from '../../App';
import googleIcon from '../../assets/images/google_icon.png';
import { Button } from '@mui/material';


const SignUp = ()=>{

         const [inputIndex, setInputIndex] = useState(null);
         const [isShowPassword,setisShowPassword] = useState(false);
         const [isShowConfirmPassword,setisShowConfirmPassword] = useState(false);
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
            <div className='row'>
                <div className='col-md-8    align-items-center  part1
                justify-content-center'>
                    <h1 className='pt-5 pl-3'>BEST UX/UI FASHAION ECOMMERCE DASHBOARD & ADMIN PANNEL</h1>
                    
                    <p className='pl-3'>Lorem ipsum dolor sit amet . The graphic and typographic operators know this well, 
                        in reality all the professions dealing with the universe of communication have a stable relationship 
                        with these words, but what is it? Lorem ipsum is a dummy text without any sense.

                       It is a sequence of Latin words that, as they are positioned,
                        do not form sentences with a complete sense, 
                        but give life to a test text useful to fill spaces 
                        that will subsequently be occupied from ad hoc texts composed by communication professionals.

                       It is certainly the most famous placeholder text even if
                        there are different versions distinguishable from the order 
                        in which the Latin words are repeated.

                       Lorem ipsum contains the typefaces more in use, an aspect that 
                       allows you to have an overview of the rendering of the text in terms
                        of font choice and font size .</p>
                       <div className='w-100 mt-4'>
                         <Link  to={'/'}><Button className='btn-blue btn-lg btn-big '>
                            <FaHome/>Go To Home</Button></Link>
                       </div>
                
                </div>

                 <div className='col-md-4'>
                    <div className="loginBox">
                <div className='logo text-center'>
                    <img  src= {Logo} width="40px"/>
                    <h5 className='font-weight-bold'> Sign Up to Hotesh</h5>
                    </div>



                    <div className='wrapper mt-0 card border'>
                        <form>
                            <div className={`form-group mb-3 mt-1 position-relative 
                                ${inputIndex ===0 && 'focus'}`}>
                                 <span className='icon'><FaUserCircle /></span>
                               
                               
                                <input type='text' className='form-control' placeholder='enter your  name' onFocus={()=>focusInput(0)}
                                
                                onBlur={()=>setInputIndex(null)}/>
                            </div>

                             <div className={`form-group mb-3 position-relative 
                                ${inputIndex ===1 && 'focus'}`}>
                                 <span className='icon'><MdEmail /></span>
                               
                               
                                <input type='text' className='form-control' placeholder='enter your  email' onFocus={()=>focusInput(1)}
                                
                                onBlur={()=>setInputIndex(null)}/>
                            </div>

                            
                             <div className={`form-group mb-3 position-relative 
                                ${inputIndex ===2 && 'focus'}`}>
                                 <span className='icon'><RiLockPasswordFill /></span>
                                <input type={`${isShowPassword===true?'text':'password'}`}   className='form-control' placeholder='enter your password'
                                 onFocus={()=>focusInput(2)}
                               onBlur={()=>setInputIndex(null)}/>
                               <span className='toggleshowPassword' onClick={()=>setisShowPassword(!isShowPassword)}>
                                {
                                    isShowPassword===true ? <FaEye/> :<FaRegEyeSlash/>
                                }
                                </span>
                            </div>
                             <div className={`form-group mb-3 position-relative 
                                ${inputIndex ===3 && 'focus'}`}>
                                 <span className='icon'><IoShieldCheckmark  /></span>
                                <input type={`${isShowConfirmPassword===true?'text':'password'}`}   className='form-control' placeholder=' confirm password'
                                 onFocus={()=>focusInput(3)}
                               onBlur={()=>setInputIndex(null)}/>
                               <span className='toggleshowPassword' onClick={()=>setisShowConfirmPassword(!isShowConfirmPassword)}>
                                {
                                    isShowConfirmPassword===true ? <FaEye/> :<FaRegEyeSlash/>
                                }
                                </span>
                            </div>

                             <FormControlLabel required control={<Checkbox />} label="I agree to all Terms &Conditions"/>

                            <div className='form-group'>
                                <Button className="btn-blue btn-lg w-100 btn-big">Sign Up</Button>
                            </div>
                            
                            <div className='form-group text-center'>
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

                         <div className='wrapper mt-2 card border footer p-2'>
                        <span className='text-center'>
                            Already have an account?
                            <Link to={'/login'} className='link color ml-2'>
                            Login
                            </Link>
                        </span>
                    </div>
                    </div>

                   
                   

                </div>
                </div>

            </div>
            

        </section>
            </>
        )

}
export default SignUp;