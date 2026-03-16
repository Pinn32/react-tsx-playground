import { useEffect, useState } from "react";

export default function TestCompo() {

    const [count, setCount] = useState(0);
    // setTimeout(()=> {
        console.log(`count1 (initial): ${count}`);
    // }, 200);  // 0.2s 后再 log

    function onClickEvent() {
        setCount(prev => prev+1);
        // setTimeout(()=> {
            console.log(`count2 (onclick): ${count}`);
        // }, 1000);  // 1s 后再 log onclick
    }

    useEffect(() => {
        // const timer = setTimeout(()=> {
            console.log(`count3 (effect): ${count}`);
        // }, 200);  // 0.2s 后再 log

        // return (() => clearTimeout(timer))
    }, [count]);

    return(
        <button onClick={onClickEvent}>Click Me!</button>
    )
}