import './App.css'
import useToast from './CustomHook/useToast';

function App() {
  const toast = useToast();

  const handleSuccessFire = () => {
    toast.success("Success Event Fire");
  } 

  const handleErrorFire = () => {
    toast.error("Error Event Fire", {
      position: "bottom-left"
    });
  } 
  const handleInfoFire = () => {
    toast.info("Info Event Fire", {
      position: "bottom-right",
      duration: 5000,
    });
  } 
  const handleWarnFire = () => {
    toast.warn("Warn Event Fire", {
      position: "top-left",
      duration: 4000
    });
  } 

  return (
    <>
      <h1 style={{textAlign: 'center'}}>Example of Toast Component</h1>
      <div className='eventBtns'>
          <button onClick={handleSuccessFire}>Fire Success Toast</button>
          <button onClick={handleErrorFire}>Fire Error Toast</button>
          <button onClick={handleInfoFire}>Fire Info Toast</button>
          <button onClick={handleWarnFire}>Fire Warn Toast</button>
      </div>
      {toast.renderToasts()}
    </>
  )
}

export default App
