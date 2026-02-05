import React, { useEffect, useState } from 'react'


function Main() {
    
    const [deta,setdeta] = useState([])
    const [chek,setchek] = useState(false)
    const [add,setadd] = useState("")

    function fechfunc (){
        fetch("http://localhost:3000/card")
        .then(response => response.json())
        .then(data => setdeta(data))
    }
    useEffect(()=>{
        fechfunc()
    },[])

    function deletefuck (id){
        fetch(`http://localhost:3000/card/${id}`,{
            method:"DELETE"
        }).then(() => fechfunc())
    }

    function addfunc (){
        fetch("http://localhost:3000/card",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({title:add})
        }).then(() => fechfunc())
    }

  return (
    <div>
      <div className='bg-[#1b1b1c] w-[300px] h-[300px] rounded-[32px] border-[7px] border-[#0f0e0e] p-[7px]'>
        <h1 className='text-white font-black text-center'> To Do List</h1>
        <div className='w-full h-[30px] rounded-[23px] bg-[#565657] '>
          <input onChange={(e)=>{
            setadd(e.target.value)
          }} className='ml-[10px] w-[230px] text-white' placeholder='add task...' type="text" />
          <button onClick={()=>{addfunc()}} className='font-black text-white w-[28px] h-[28px] mt-[1px] bg-[#191717] rounded-[50%] text-center'>+</button>
        </div>
        <div>
            <div>
        {deta.map((obj)=>{
            return(
                <div className='w-full h-[43px] rounded-[18px] bg-[#151414] p-[7px] flex justify-between '>
                    <button className='text-white' onClick={()=>{setchek(!chek)}} >{chek ? '✓' : '✗'}</button>
                    <h1 style={{ textDecoration: chek ? 'line-through' : 'none' }} className={`text-white`}>{obj.title}</h1>
                    <button onClick={()=>{
                        deletefuck(obj.id)
                    }} className='text-[9px]'>❌</button>
                </div>
            )
        })}
      </div>
        </div>
      </div>
    </div>
  )
}

export default Main
