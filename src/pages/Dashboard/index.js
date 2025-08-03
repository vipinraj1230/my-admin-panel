import DashboardBox from "./Component/dashboardBox";
import { FaUserCircle } from "react-icons/fa";
import { IoCartSharp } from "react-icons/io5";
import { IoBagHandle } from "react-icons/io5";
import { IoIosStar } from "react-icons/io";


import Button from '@mui/material/Button';
import { HiDotsVertical } from "react-icons/hi";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useState } from 'react';
import { IoIosTimer } from "react-icons/io";
import { Chart } from "react-google-charts";
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { FaEye } from "react-icons/fa";
import { GoPencil } from "react-icons/go";
import { MdDelete } from "react-icons/md";
import Pagination from '@mui/material/Pagination';


export const data = [
  ["Year","Sales","Expenses"],
  ["2013", 3300,400],
  ["2014", 1100,450],
  ["2015",550,1420],
  ["2016", 1030,560], 
  
];

export const options = {
 
  'backgroundColor':'transparent',
  'chartArea': {'width':'100%','height':'100'},
};

const Dashboard = ()=>{
      const ITEM_HEIGHT = 48;
       const [anchorEl, setAnchorEl] = useState(null);
        const [showBy, setshowBy] = useState('');
        const [showByCatBy, setCatBy] = useState('');



        


      const open = Boolean(anchorEl);
      const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
      };
      const handleClose = () => {
        setAnchorEl(null);
      };
    
    return(
        <>
        <div className="right-content w-100">
           <div className="row  dashboardBoxWrapperRow">
            <div className="col-md-8">
                 <div className="dashboardBoxWrapper d-flex">

                    <DashboardBox color={["#1da256","#48d483"]} icon = {< FaUserCircle/>} />
                  <DashboardBox color={["#c012e2","#eb64fe"]} icon = {< IoCartSharp/>}/>
                  <DashboardBox color={["#2c78e5","#60aff5"]} icon = {<IoBagHandle/>}/>
                   <DashboardBox color={["#e1950e","#f3cd29"]} icon = {< IoIosStar />}/>
                 

               
                  </div>
            </div>
            <div className="col-md-4 pl-0 graphBox">
                <div className="box">
                    <div className="d-flex align-items-center w-100 bottomEle">
                      <h4 className="text-white mb-0 mt-0 ml-4">Total Sales</h4>


                      <div className='ml-auto'>
                      <Button className="ml-auto toggleIcon" onClick={handleClick}>< HiDotsVertical/></Button>
                       <Menu
                          className='dropdown_menu'

                               MenuListProps={ {
                               'aria-labelledby': 'long-button',
                               }}
                          anchorEl={anchorEl}
                          open={open}
                          onClose={handleClose}
                          PaperProps={{
                              style: {
                               maxHeight: ITEM_HEIGHT * 4.5,
                                width: '20ch',
                              },
                            }}
                        
                       >
        
                         <MenuItem   onClick={handleClose}>
                           <IoIosTimer/> Last day
                         </MenuItem>
                          <MenuItem   onClick={handleClose}>
                             <IoIosTimer/> Last Week
                         </MenuItem>
                          <MenuItem   onClick={handleClose}>
                           <IoIosTimer/> Last Month
                         </MenuItem>
                          <MenuItem   onClick={handleClose}>
                             <IoIosTimer/> Last Year
                         </MenuItem>
                     </Menu>
                      </div>
                     </div>

                     <h3 className=" ml-3 text-white font-weight-bold">$3,787,681.00</h3>
                     <p className="ml-3">$3, 578.90 in last month</p>
                       <Chart
                           chartType="PieChart"
                               options={options}
                                data={data}
                                width={"100%"}
                                height={"200px"}
                          
                         />                     


                </div>

            </div>

            
           </div>


           <div className="card shadow border-0 p-3 mt-4">
            <h3>Best selling Products</h3>




            <div className="row cardFilters mt-3">
              <div className="col-md-3">
                <h4>Show By</h4>


                 <FormControl  size="small" className="w-100">
                 <Select
                       value={showBy}
                       onChange={(e)=>setshowBy(e.target.value)}
                       displayEmpty
                       inputProps={{ 'aria-label': 'Without label' }}
                       id="demo-select-small-label"
                       className="w-100"
                    >
                      <MenuItem value="">
                        <em>None</em>
                      </MenuItem>
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                 </Select>  
                 </FormControl>            

              </div>

               <div className="col-md-3">
                <h4>Category By</h4>

                <FormControl size="small" className="w-100">
                 <Select
                       value={showByCatBy}
                       onChange={(e)=>setCatBy(e.target.value)}
                       displayEmpty
                       inputProps={{ 'aria-label': 'Without label' }}
                       id="demo-select-small-label"
                       className="w-100"
                    >
                      <MenuItem value="">
                        <em>None</em>
                      </MenuItem>
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                 </Select>  \
                 </FormControl>            

              </div>

                  <div className="col-md-3">
                <h4>Brand By</h4>
                  <FormControl size="small" className="w-100">
                 <Select
                       value={showBy}
                       onChange={(e)=>setshowBy(e.target.value)}
                       displayEmpty
                       inputProps={{ 'aria-label': 'Without label' }}
                       id="demo-select-small-label"
                       className="w-100"
                    >
                      <MenuItem value="">
                        <em>None</em>
                      </MenuItem>
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                 </Select> 
                 </FormControl>             

              </div>

                 <div className="col-md-3">
                <h4>Brand By</h4>
                  <FormControl size="small" className="w-100">
                 <Select
                       value={showBy}
                       onChange={(e)=>setshowBy(e.target.value)}
                       displayEmpty
                       inputProps={{ 'aria-label': 'Without label' }}
                       id="demo-select-small-label"
                       className="w-100"
                    >
                      <MenuItem value="">
                        <em>None</em>
                      </MenuItem>
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                 </Select> 
                 </FormControl>             

              </div>


            </div>

            <div className="table-responsive">
              <table className="table table-bordered v-align">
                <thead className="thead-dark">
                  <tr>
                    <th>UID</th>
                    <th>PRODUCT</th>
                    <th>CATEGORY</th>
                    <th>BRAND</th>
                    <th>PRICE</th>
                    <th>STOCK</th>
                    <th>RATTING</th>
                    <th>ORDER</th>
                    <th>SALES</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>
                  <tr >
                    <td>#1</td>
                    <td>
                      <div className="d-flex  align-items-center productBox">
                        <div className="imgWrapper">
                          <div className="img">
                            <img src="https://image.hm.com/assets/hm/49/e4/49e49474edda773cb9196cd54949e42d32241866.jpg?imwidth=1260"
                             className="w-100"/>

                          </div>

                        </div>
                        <div className="info">
                          <h6>Tops and skirt set for Female...</h6>
                          <p>Woman's exclusive summer Tops and skirt set
                            for Female Tops and skirt set</p>

                        </div>

                      </div>
                    </td>
                    <td>womans</td>
                    <td>richman</td>
                   
                      <td><del className="old">$21.00</del>
                    <span className="new text-danger">$21.00</span></td>

                    
                    
                    <td>30</td>
                    <td>4.9(16)</td>
                    <td>380</td>
                    <td>$38k</td>
                    <td>
                      <div className="actions d-flex align-items-center">
                        <Button className="secondary" color="secondary">< FaEye/></Button>
                        <Button  className = "success" color="success"><GoPencil/></Button>
                        <Button className="error"  color="error"><  MdDelete/></Button>

                      </div>
                    </td>


                  </tr>

                </tbody>
              </table>
              

             <div className="d-flex tableFooter">
              <p>showing 12 0f 60 result</p>
               <Pagination count={10} color="primary" className="pagination" showFirstButton showLastButton/>

             </div>

            </div>

           </div>
        </div>
        </>
    )

}
export default Dashboard;