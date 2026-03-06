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

        setDescription('');
        setHeading('');

    }
    let removeall = () => {
        let copytask = [...task];
        copytask.splice(0, copytask.length);
        setTask(copytask);
        localStorage.clear();
    }

    let remove = (idx) => {
        let copytask = [...task];
        copytask.splice(idx, 1);
        setTask(copytask);
        localStorage.setItem("task", JSON.stringify(copytask));
    }

    return (

        <div className="bg-[#222] text-white w-screen  h-[100vh] lg:flex">

            {/* input window */}

            <div className="flex flex-col sm:h-[50vh] lg:w-1/2 mx-10 sm:items-center lg:mt-7">
                <h1 className="mt-3 mb-10 text-center font-medium text-4xl">Add Task</h1>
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
                <h1 className="text-center font-medium text-4xl mt-10" >Your Task's</h1>
                <div className="flex flex-wrap mt-10 relative gap-5  mb-10 justify-center items-center" id="content">
                    {

                        task.map((items, idx) => {

                            if (items.heading == '') return;
                            else {
                                return (
                                    <div key={idx} className="h-[200px] w-[200px] bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] bg-cover">
                                        <div className="h-[80%] flex flex-col items-center">
                                            <h1 className="mt-3 p-3 pb-0 text-black font-medium text-2xl break-all overflow-y-visible box-border overflow-x-clip">{items.heading}</h1>
                                            <p className="p-4 pt-2 text-black mb-1 box-border break-word break-all overflow-y-auto">{items.description}</p>
                                        </div>
                                        <div className="flex justify-center h-[20%]">
                                            <button onClick={(idx) => {
                                                remove(idx);
                                            }} className="bg-amber-500 px-2 text-[#222] font-medium rounded-xl cursor-pointer h-[80%]">Remove</button>
                                        </div>

                                    </div>
                                )
                            }
                        })
                    }


                </div>
                {
                    task.length > 1 && (
                        <div className="flex justify-center mb-2 h-10 w-full text-white">
                            <button onClick={removeall} className="bg-red-400 rounded-2xl text-black font-medium p-2 cursor-pointer">Remove All</button>
                        </div>
                    )
                }
            </div>
        </div>

    )
}