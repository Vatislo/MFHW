// 1

import { ClickCounter } from './ClickCounter'
import { useState, useEffect } from 'react';

export function EditName() {

    const [inputVal, setInputVal] = useState('');
    const [name, setName] = useState('Vlad');
    
    useEffect(() => {
      console.log("считаем:" + name)
    },[name])

    return (
        <>
            <input
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
            />
            <button onClick={() => setName(inputVal)}>Задать name</button> <br />
            <ClickCounter name={name} />
        </>
    )
}