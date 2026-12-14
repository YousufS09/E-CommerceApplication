import { useState } from 'react';

export default function Counter(){
    const [number , setNumber] = useState(0);

    function increase(){
        setNumber(number + 1);
    }
    return(
        <button type="button" className="counter" onClick={increase}>Count is {number}</button>
    )
}

