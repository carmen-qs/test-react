
export const generateNumbers = () => {
  const numbers =  [];
  for (let i = 0; i < 10000; i++){
    numbers.push(Math.floor(Math.random()*10000));


  } 
  return numbers;
  
  
}

