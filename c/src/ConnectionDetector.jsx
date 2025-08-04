import { useState, useEffect } from "react";


export const ConnectionDetector = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
  
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    }
  }, [])
  
  console.log(navigator.onLine);
  
  return (
    <>
        <h1>ConnectionDetector</h1>
        <p 
          style={{color: isOnline ? 'green': 'red'}}
        > {isOnline ? '🟢 You are connected' : ' 🔴 You are not connected'} </p>
    </>
  )
}

