import {useState} from 'react'

// compenent yang nak di test
function Counter({max = 5}) {
    const [count, setCount] = useState(0)
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount((c) => c + 1)} disabled={count >= max}>+1</button>
            <button onClick={()=> setCount(0)}>Reset</button>
        </div>
    )
}

export default Counter   