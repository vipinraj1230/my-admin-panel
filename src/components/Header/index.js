import { Link } from "react-router-dom";
import logo from '../../assets/images/logo_d.jpg'
import Button from '@mui/material/Button';
import { MdMenuOpen } from "react-icons/md";
import { MdOutlineMenu } from "react-icons/md";
import SearchBox from "../SearchBox";
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
import { FaCartShopping } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaBell } from "react-icons/fa";


import  React,{useContext, useState} from 'react';
import Menu from '@mui/material/Menu';
import Avatar from '@mui/material/Avatar';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import Logout from '@mui/icons-material/Logout';
import { FaShieldAlt } from "react-icons/fa";
import { MyContext } from "../../App";
const Header = ()=>{
    const [anchorEl, setAnchorEl] = useState(null);
    const [isOpennotificationDrop, setisOpennotificationDrop] = useState(false);
   const openMyAcc = Boolean(anchorEl);
   const openNotifications = Boolean(isOpennotificationDrop);

   



   const context = useContext(MyContext);

  const handleOpenMyAccDrop = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMyAccDrop = () => {
    setAnchorEl(null);
  };
  const handleOpennotificationsDrop =()=>{
    setisOpennotificationDrop(true)
  };
  const handleClosenotificationsDrop =()=>{
    setisOpennotificationDrop(false)
  };

    return(
        <>
        <header className="d-flex align-items-center">
            <div className="container-fluid w-100">
                <div className="row d-flex align-items-center">
                    {/*Logo Wrapper*/}
                    <div className="col-xs-3 part1">
                        <Link to={'/'} className="d-flex align-items-center logo">
                        <img src={logo} className="logo"/>
                        <span className="ml-2">HOTESH</span>
                        </Link>
                    </div>
                    <div className="col-sm-3 d-flex align-items-center part2 pl-4">
                        <Button className="rounded-circle mr-3" onClick={()=>context.setIsToggleSidebar(!context.isToggleSidebar)}>
                        {
                          context.isToggleSidebar === false ? <MdMenuOpen/> :<MdOutlineMenu/>
                        }
                        </Button>
                        <SearchBox/>
                    </div>

                    <div className="col-sm-7 d-flex align-items-center justify-content-end part3">
                        <Button className="rounded-circle mr-3" onClick={()=>context.setThemeMode(!context.themeMode)}><MdLightMode /></Button>
                        <Button className="rounded-circle mr-3"><FaCartShopping/></Button>
                        <Button className="rounded-circle mr-3"><MdEmail/></Button>

                        <Button className="rounded-circle mr-3"
                        onClick={handleOpennotificationsDrop}><FaBell/></Button>

        <div className="dropdownWrapper  position-relative">
        <Menu
        anchorEl={isOpennotificationDrop}
        className="notifications dropdown_list"
        id="notifications"
        open={openNotifications}
        onClose={handleClosenotificationsDrop }
        onClick={handleClosenotificationsDrop }
           transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        
      >
        <div className="head pl-3 pb-2">
            <h4>Order(12)</h4>
        </div>
         <Divider  className="mb-1"/>

         <div className="scroll">
            <MenuItem onClick={handleClosenotificationsDrop }>
        <div className="d-flex ">
          <div>
             <div className="userImg">
                                <spam className="rounded-circle">
                                    <img src="https://th.bing.com/th/id/OIP.e1KNYwnuhNwNj7_-98yTRwHaF7?rs=1&pid=ImgDetMain"/>
                                </spam>
                              </div>
                        </div>
                    <div className="dropdownInfo">
                        <h4>
                            <span>
                            <b>Mahmul </b>
                            added to this favorite List
                            <b>Leather belt steve madden</b>
                        </span>
                        </h4>
                        <p className="text-sky">few second ago !</p>
                    </div>
        </div>
         
        </MenuItem>
         <MenuItem onClick={handleClosenotificationsDrop }>
        <div className="d-flex ">
          <div>
             <div className="userImg">
                                <spam className="rounded-circle">
                                    <img src="https://th.bing.com/th/id/OIP.e1KNYwnuhNwNj7_-98yTRwHaF7?rs=1&pid=ImgDetMain"/>
                                </spam>
                              </div>
                        </div>
                    <div className="dropdownInfo">
                        <h4>
                            <span>
                            <b>Mahmul </b>
                            added to this favorite List
                            <b>Leather belt steve madden</b>
                        </span>
                        </h4>
                        <p className="text-sky">few second ago !</p>
                    </div>
        </div>
         
        </MenuItem>
        <MenuItem onClick={handleClosenotificationsDrop }>
        <div className="d-flex ">
          <div>
             <div className="userImg">
                                <spam className="rounded-circle">
                                    <img src="https://th.bing.com/th/id/OIP.e1KNYwnuhNwNj7_-98yTRwHaF7?rs=1&pid=ImgDetMain"/>
                                </spam>
                              </div>
                        </div>
                    <div className="dropdownInfo">
                        <h4>
                            <span>
                            <b>Mahmul </b>
                            added to this favorite List
                            <b>Leather belt steve madden</b>
                        </span>
                        </h4>
                        <p className="text-sky">few second ago !</p>
                    </div>
        </div>
         
        </MenuItem>
         <MenuItem onClick={handleClosenotificationsDrop }>
        <div className="d-flex ">
          <div>
             <div className="userImg">
                                <spam className="rounded-circle">
                                    <img src="https://th.bing.com/th/id/OIP.e1KNYwnuhNwNj7_-98yTRwHaF7?rs=1&pid=ImgDetMain"/>
                                </spam>
                              </div>
                        </div>
                    <div className="dropdownInfo">
                        <h4>
                            <span>
                            <b>Mahmul </b>
                            added to this favorite List
                            <b>Leather belt steve madden</b>
                        </span>
                        </h4>
                        <p className="text-sky">few second ago !</p>
                    </div>
        </div>
         
        </MenuItem>
          <MenuItem onClick={handleClosenotificationsDrop }>
        <div className="d-flex ">
          <div>
             <div className="userImg">
                                <spam className="rounded-circle">
                                    <img src="https://th.bing.com/th/id/OIP.e1KNYwnuhNwNj7_-98yTRwHaF7?rs=1&pid=ImgDetMain"/>
                                </spam>
                              </div>
                        </div>
                    <div className="dropdownInfo">
                        <h4>
                            <span>
                            <b>Mahmul </b>
                            added to this favorite List
                            <b>Leather belt steve madden</b>
                        </span>
                        </h4>
                        <p className="text-sky">few second ago !</p>
                    </div>
        </div>
        </MenuItem>
        <MenuItem onClick={handleClosenotificationsDrop }>
        <div className="d-flex ">
          <div>
             <div className="userImg">
                                <spam className="rounded-circle">
                                    <img src="https://th.bing.com/th/id/OIP.e1KNYwnuhNwNj7_-98yTRwHaF7?rs=1&pid=ImgDetMain"/>
                                </spam>
                              </div>
                        </div>
                    <div className="dropdownInfo">
                        <h4>
                            <span>
                            <b>Mahmul </b>
                            added to this favorite List
                            <b>Leather belt steve madden</b>
                        </span>
                        </h4>
                        <p className="text-sky">few second ago !</p>
                    </div>
        </div>
         
        </MenuItem>
         <MenuItem onClick={handleClosenotificationsDrop }>
        <div className="d-flex ">
          <div>
             <div className="userImg">
                                <spam className="rounded-circle">
                                    <img src="https://th.bing.com/th/id/OIP.e1KNYwnuhNwNj7_-98yTRwHaF7?rs=1&pid=ImgDetMain"/>
                                </spam>
                              </div>
                        </div>
                    <div className="dropdownInfo">
                        <h4>
                            <span>
                            <b>Mahmul </b>
                            added to this favorite List
                            <b>Leather belt steve madden</b>
                        </span>
                        </h4>
                        <p className="text-sky">few second ago !</p>
                    </div>
        </div>
         
        </MenuItem>
         </div>

         <div className="pl-3 pr-3 w-100 pt-3 pb-1">
             <Button className="btn-blue w-100">View all notifications</Button>
         </div>
        
        

        
      </Menu>
     </div>

     {
      context.isLogin !== true ? 
      <Link to={'/login'}>
      <Button className="btn-blue btn-lg btn-round">Sign In</Button></Link>
      :
                  <div className="myAccWrapper">
                         <Button className="myAcc d-flex align-items-center"
                         onClick={handleOpenMyAccDrop}>

                            <div className="userImg">
                                <spam className="rounded-circle">
                                    <img src="https://th.bing.com/th/id/OIP.e1KNYwnuhNwNj7_-98yTRwHaF7?rs=1&pid=ImgDetMain"/>
                                </spam>
                            </div>
                            <div className="userInfo">
                                <h4>Ashwani Kumar</h4>
                                <p className="mb-0">@ashwani497415</p>

                            </div>
                        </Button>
         <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={openMyAcc}
        onClose={handleCloseMyAccDrop }
        onClick={handleCloseMyAccDrop }
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={handleCloseMyAccDrop }>
          <Avatar /> My account
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleCloseMyAccDrop }>
          <ListItemIcon>
            <FaShieldAlt fontSize="small" />
          </ListItemIcon>
          Reset Password
        </MenuItem>
        <MenuItem onClick={handleCloseMyAccDrop }>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

     </div>

     }
     
         


    
                        

                    
                    </div>

                </div>

            </div>
        </header>
        
        
        </>
    );

}
export default Header;