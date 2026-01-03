import { useState, useCallback, useEffect, useRef } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [char, setChar] = useState(false)
  const [password, setPassword] = useState("")

  //useRef hook
  const passwordRef = useRef(null) // to select the password, to communicate betweeb the copy button and password


  // method is optimized using usecallBack (it keeps in the cache)
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(number) str += "0123456789"
    if(char) str += "!@#$%^&*()_+{}[]~"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)

    }
    setPassword(pass)
  }, [length, number, char, setPassword]) // why this setPassword??

  const copyPasswordToClipBoard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,5) // only selects the given range
    window.navigator.clipboard.writeText(password)
  },[password])



  // to run every time these dependecies change useEffect is used
  useEffect(() => {
    passwordGenerator()
  }, [length, number, char, passwordGenerator])


  return (
   <>
  <div className="w-screen h-screen flex items-center justify-center bg-gray-900">
    <div className="w-full max-w-md shadow-md rounded-lg px-4 py-8 bg-gray-700 text-orange-500">
      <h2 className="text-white text-center my-3">Password Generator</h2>
      <div className="flex shadow rounded-lg overflow-hidden">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-2 px-3 bg-gray-600 text-white rounded"
          placeholder="Password"
          readOnly
          ref={passwordRef}
        />
        <button 
        onClick ={copyPasswordToClipBoard} 
        className="outline-none bg-blue-400 text-white px-3 py-0.5 shrink-0">copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range"
          min={6}
          max={20}
          value = {length}
          className='curson-pointer'
          onChange={(e) => {setLength(e.target.value)}}
           />
           <label>Length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked = {number}
          id="numberInput"
          onChange = {() => {
            setNumber((prev) => !prev)
          }}
          />
          <label>Numbers</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked = {char}
          id="charInput"
          onChange = {() => {
            setChar((prev) => !prev)
          }}
          />
          <label>Characters</label>

        </div>


      </div>
     

      
    </div>
  </div>
</>


  )
}

export default App
