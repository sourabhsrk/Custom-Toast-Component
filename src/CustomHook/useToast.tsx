import { useState } from "react";
import ToastComp from "../Components/ToastComp";

type toastType = "success" | "error" | "warning" | "info";
type toastPositions = "top-right" | "top-left" | "bottom-right" | "bottom-left";

type toastOptionsType = {
  position?: toastPositions;
  duration?: number;
  type: toastType;
};

type toastObjType = {
  id: number;
  msg: string;
  type: toastType;
  position?: toastPositions;
  duration?: number;
};

let toastId = 0;
const useToast = (maxToastLimit = 5) => {
  const [toasts, setToasts] = useState<toastObjType[]>([]);
  const [lastPosition, setLastPosition] = useState("");
 
  const addToast = (msg: string, options: toastOptionsType) => {
    const id = ++toastId;
    const position = options.position || "top-right";
    const newToast = {
      id,
      msg,
      ...options,
    };
    if (position === lastPosition) {
      setToasts((prev) => {
        if(position === "top-right" || position === "top-left"){
          return [newToast, ...prev].slice(0,maxToastLimit);
        }
        return [...prev,newToast].slice(-maxToastLimit);
      });
    } else {
      setLastPosition(position);
      setToasts([newToast]);
    }
  };

  const removeToast = (id: number) => {
    setToasts((prev) => {
      return prev?.filter((toast) => toast.id !== id);
    });
  };

  const renderToasts = () => {
    return (
      <div className={`toast-container toast-${lastPosition}`}>
        {toasts.map((toast,idx) => {
          let animationClass = '';
          if(lastPosition.startsWith('top')){
            animationClass = idx === 0 ? 'new' : 'shift-down';
          } else {
            animationClass = idx === toasts.length - 1 ? 'new' : 'shift-up'; 
          }
          return (
          <ToastComp
            key={toast.id}
            {...toast}
            onClose={() => removeToast(toast.id)}
            animationClass={animationClass}
          />
        )})}
      </div>
    );
  };

  const toastFunctions = {
    success: (msg: string, opt?: any) => addToast(msg, { ...opt, type: "success" }),
    warn: (msg: string, opt?: any) => addToast(msg, { ...opt, type: "warning" }),
    error: (msg: string, opt?: any) => addToast(msg, { ...opt, type: "error" }),
    info: (msg: string, opt?: any) => addToast(msg, { ...opt, type: "info" }),
    removeToast,
    renderToasts,
  };
  return toastFunctions;
};

export default useToast;
