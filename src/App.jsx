import { useState } from "react";

function App() {
   const [title, setTitle] = useState("");
   const [details, setdetails] = useState("");

   const [task, settask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(title, details);

    setTitle("");
    setdetails("");
    const copytask = [...task];
    copytask.push({title, details});
    console.log(copytask);
    settask(copytask);
    
  };
  const deleteNote = (index)=>{
  const copytask = [...task];
 copytask.splice(index,1);
 settask(copytask);

  }
 

  return (
    <div className="min-h-screen bg-black text-white flex flex-col lg:flex-row items-start">

      {/* LEFT SIDE - FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-4 py-8">
        <form
          onSubmit={submitHandler}
          className="flex flex-col gap-6 w-1/2 max-w-xl"
        >
          <input
            className="px-5 py-2 rounded-2xl border border-gray-600 bg-black font-medium focus:outline-none focus:border-white"
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="px-5 py-4 h-60 rounded-2xl border border-gray-600 bg-black font-medium focus:outline-none focus:border-white"
            placeholder="Description"
            value={details}
            onChange = {(e) => setdetails(e.target.value)}
          />

          <button className="bg-white py-2 rounded-2xl text-black w-full sm:w-1/2 mx-auto active:bg-black transition">
            Add Notes
          </button>
        </form>

        {/* Image Section (kept commented as you wanted) */}
        
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            className="w-full max-w-sm rounded-xl object-cover"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_sqgwCGIrIjVa92_OEZSWWoD8VBoCGicvlA&s"
            alt="Note"
          />
        </div>
        
      </div>

      {/* RIGHT SIDE - NOTES */}
      <div className="w-full lg:w-1/2 border-t lg:border-t-0 lg:border-l border-gray-700 p-6 bg-black ">
        
        <h1 className="text-xl font-bold mb-4 text-center lg:text-left">
          Notes
        </h1>

       
       <div className="flex flex-wrap gap-5">

          {task.map(function(elem,index){
            return <div key={index} className=" flex justify-between flex-col items-start h-60 w-2/5 p-10  rounded-xl bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black bg-cover">
              <h3 className="text-xl font-bold leading-tight">{elem.title}</h3>
              <p className=" font-bold leading-tight text-gray-500">{elem.details}</p>
             <button
  onClick={() => deleteNote(index)}
  className="bg-red-500 text-white text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 
             rounded-full w-fit  sm:w-auto mt-auto 
             hover:bg-red-600 active:bg-black transition">
  Delete
</button></div>
          })}

        </div>
      </div>

    </div>
  );
}

export default App;