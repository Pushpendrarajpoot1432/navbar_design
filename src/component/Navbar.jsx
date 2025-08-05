import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import AddIcon from '@mui/icons-material/Add';
import { menuData } from '../data/menu';

const Navbar = () => {
    const [index, setIndex] = useState(0);
    const [isActive, setIsActive] = useState(false)

    const acitveMenu = (i) => {
        setTimeout(() => {
            setIsActive(true);
        }, 0)
        setIndex(i)
    }
    const closeMenu = () => {
        setIsActive(false);
        setTimeout(() => {
            setIndex(null)
        }, 300)
    }
    return (
        <nav className="navbar">
            <div className="logo">Gurha Tech</div>
                {menuData.map((link, i) => (
  
                        <div className={`menu`}>
                            <Link className={ index === i ? 'active' : '' } onClick={() => acitveMenu(i)} key={i} to='#'><span>{link.title}</span>{link.children && <span><KeyboardArrowRightIcon/></span>}</Link>
                            {link.children && index === i && <div className={`submenu ${isActive ? 'active' : ''}`} >
                                <div className="submenu-header"><span onClick={closeMenu}><KeyboardArrowLeftIcon/><p style={{ position:'absolute',left:'35px',top:'13px', }}>BACK</p></span><span style={{ paddingBottom:'5px',textTransform:'uppercase' }}>{link.title}</span></div>
                                {link?.children.map((sublink, j) => (
                                    <Link key={j}><span>{sublink?.title}</span><span>{false && <AddIcon/>}</span></Link>
                                ))}
                            </div>}
                        </div>
   
                ))}
  
        </nav>
    )
}

export default Navbar