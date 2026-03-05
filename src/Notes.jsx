import React, { useState } from "react";


export default function Notes() {
    let [heading, setHeading] = useState('');
    let [description, setDescription] = useState('');
    let [task, setTask] = useState(JSON.parse(localStorage.getItem("task")) || []);
    // localStorage.clear();
    let submithandle = (e) => {
        e.preventDefault();

        const copytask = [...task];
        copytask.push({ heading, description });

        setTask(copytask);
        localStorage.setItem("task", JSON.stringify(copytask));
        console.log(task);
        console.log(title);

        setDescription('');
        setHeading('');
    }
    let remove = (idx) => {
        let copytask = [...task];
        copytask.splice(idx, 1);
        setTask(copytask);
        localStorage.setItem("task", JSON.stringify(copytask));
    }
    const title = JSON.parse(localStorage.getItem("task")) || [];

    return (

        <div className="bg-[#222] text-white w-screen h-[100vh] lg:flex">

            {/* input window */}

            <div className="flex flex-col w-1/2 mx-10  lg:my-10">
                <h1 className="mt-3 mb-10 text-center font-medium text-4xl">Add Notes</h1>
                <form onSubmit={(e) => {
                    submithandle(e);
                }}>
                    <input type="text" placeholder="Enter Task" value={heading} className="text-white pl-5 border-1 h-10 outline-none w-full" onChange={(e) => {
                        setHeading(e.target.value);
                    }} />
                    <textarea placeholder="Description" value={description} onChange={(e) => {
                        setDescription(e.target.value);
                    }} className="text-white border-1 pl-5 pt-2 text-left outline-none h-[100px]  mt-5 w-full" />
                    <button className="active:bg-gray-300 active:scale-99 active:text-black active:border-0 w-full h-12 outline-none border-1 py-1 rounded-sm bg-black text-white cursor-pointer px-1 mt-5 mb-5">Submit</button>
                </form>
            </div>

            {/* output window */}

            <div className="lg:w-1/2 bg-gray-800 h-full overflow-auto lg:border-l-2">
                <h1 className="text-center font-medium text-4xl mt-10" >Your Notes</h1>
                <div className="flex flex-wrap mt-10 ml-9 mb-10" id="content">
                    {

                        title.map((items, idx) => {

                            if (items.heading == '') return;
                            else {
                                return (
                                    <div className="text-black relative pb-4 overflow-y-scroll break-words h-[200px] w-[200px] bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] bg-cover shrink-0 rounded-3xl mt-3 ml-5" key={idx}>
                                        <h1 className="  text-[#8d5a2b] pl-6 pr-4 pt-8 font-medium text-2xl">{items.heading}</h1>
                                        <p className=" w-[180px] pl-6 pr-4 pb-4 pt-1 mt-0 border-black">{items.description}</p>
                                        <button onClick={() => {
                                            remove(idx);
                                        }} className="pl-4 bg-amber-400 rounded-2xl w-fit text-center pr-4 pb-1  mt-2  absolute left-13 bottom-3 cursor-pointer ">Remove</button>
                                    </div>
                                )
                            }

                        })
                    }
                </div>
            </div>
        </div>

    )
}