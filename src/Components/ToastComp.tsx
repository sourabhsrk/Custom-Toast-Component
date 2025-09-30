import { FaCheck } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { BiErrorCircle } from "react-icons/bi";
import { AiOutlineWarning } from "react-icons/ai";
import { AiOutlineInfoCircle } from "react-icons/ai";
import { useEffect } from "react";

interface ToastCompProps {
    id: number,
    msg: string,
    type: 'success' | 'error' | 'warning' | 'info',
    position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left',
    onClose: () => void,
    animationClass: string,
    duration?: number;
}

const ToastComp = ({id, msg, type = 'success', duration=3000, onClose, animationClass}: ToastCompProps) => {
  const getToastIcon = () => {
    switch(type) {
        case "success":
            return <FaCheck/>
        case "error":
            return <BiErrorCircle/>
        case "warning":
            return <AiOutlineWarning/>
        case "info":
        default:
            return <AiOutlineInfoCircle/>
    }
  }
  useEffect(()=>{
    let id = setTimeout(()=>onClose(),duration);
    return () => clearTimeout(id);
  },[]);
  return (
    <div className={`toast toast-${type} ${animationClass}`}>
        <div className='toast-icon'>{getToastIcon()}</div>
        <div className='toast-content'>
            <p className='toast-msg'>{msg} {id}</p>
        </div>
        <button className='toast-closeBtn' onClick={onClose}><IoClose/></button>
    </div>
  )
}

export default ToastComp
