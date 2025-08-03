import Button from '@mui/material/Button';
import { MdDashboard } from "react-icons/md";
import { FaAngleRight } from "react-icons/fa6";
import { AiFillProduct } from "react-icons/ai";
import { FaShoppingCart } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { MyContext } from '../../App';



const Sidebar = ()=>{

    const [activeTab, setActiveTab]=useState(0);
    const [isToggleSubmenu, setIsToggleSubmenu] = useState(false);

    const context = useContext(MyContext);

    const isOpenSubmenu=(index)=>{
        setActiveTab(index);
        setIsToggleSubmenu(!isToggleSubmenu)
    }




    return(
        <>
        <div className="sidebar">
            <ul>
                <li>
                    <Link to="/">
                    <Button className={`w-100 ${activeTab===0 ? 'active' :''}`} >
                    <span className='icon'><MdDashboard/></span>
                    Dashboard
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>  
                    </Link>
                </li>
                <li>
                     
                    <Button className={`w-100 ${activeTab===1  ? 'active' :''}`} onClick={()=>isOpenSubmenu(1)}>
                    <span className='icon'><AiFillProduct/></span>
                    Products
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>
                    <div className={`submenuWrapper ${activeTab ===1 && isToggleSubmenu===true ? 'colapse' :'colapsed'}`}>
                    <ul className='submenu'>
                        <li><Link to='#'>Product List</Link></li>
                        <li><Link to='#'>Product View</Link></li>
                        <li><Link to='#'>Product Upload</Link></li>
                    </ul>
                    </div>
                   
                </li>
                <li>
                    <Link to="/">
                   <Button className={`w-100 ${activeTab===2 ? 'active' :''}`} >
                    <span className='icon'><FaShoppingCart/></span>
                    Orders
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>  
                    </Link>
                </li>
                 <li>
                    <Link to="/">
                    <Button className={`w-100 ${activeTab===3 ? 'active' :''}`} >
                    <span className='icon'><MdEmail/></span>
                    Message
                    <span className="arrow"><FaAngleRight/></span>
                    </Button> 
                    </Link> 
                </li>
                  <li>
                   <Button className={`w-100 ${activeTab===4 ? 'active' :''}`} >
                    <span className='icon'><FaBell/></span>
                    notifications
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>  
                </li>
                <li>
                    <Link to="/">
                   <Button className={`w-100 ${activeTab===5 ? 'active' :''}`} >
                    <span className='icon'><IoSettingsSharp/></span>
                    Setting
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>  
                    </Link>
                </li>
                   <li>
                    <Link to="/">
                    <Button className={`w-100 ${activeTab===6 ? 'active' :''}`} >
                    <span className='icon'><MdDashboard/></span>
                    Dashboard
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>  
                    </Link>
                </li>
                <li>
                     <Link to="/">
                   <Button className={`w-100 ${activeTab===7 ? 'active' :''}`} >
                    <span className='icon'><AiFillProduct/></span>
                    Products
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>
                    </Link>  
                </li>
                <li>
                    <Link to="/">
                   <Button className={`w-100 ${activeTab===8 ? 'active' :''}`} >
                    <span className='icon'><FaShoppingCart/></span>
                    Orders
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>  
                    </Link>
                </li>
                 <li>
                    <Link to="/">
                   <Button className={`w-100 ${activeTab===9 ? 'active' :''}`} >
                    <span className='icon'><MdEmail/></span>
                    Message
                    <span className="arrow"><FaAngleRight/></span>
                    </Button> 
                    </Link> 
                </li>
                  <li>
                    <Button className={`w-100 ${activeTab===10 ? 'active' :''}`} >
                    <span className='icon'><FaBell/></span>
                    notifications
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>  
                </li>
                <li>
                    <Link to="/">
                   <Button className={`w-100 ${activeTab===11 ? 'active' :''}`} >
                    <span className='icon'><IoSettingsSharp/></span>
                    Setting
                    <span className="arrow"><FaAngleRight/></span>
                    </Button>  
                    </Link>
                </li>
            </ul>

            <br/>

            <div className='logoutWrapper'>
                <Button variant="contained">Logout</Button>

            </div>

        </div>
        
        </>
    )
}
export default Sidebar;