"use client";
import {useState} from "react";

export default function Home() {
  const [drawer, setDrawer] = useState(false);
  function openDrawer() {
    openDrawer(true)
  }
  function closeDrawer(){
    openDrawer(false)
  }
  return (
    <div>
      {/* nav-bar  */}
      <nav className="w-full py-4  md:px-20 p-2 flex justify-between items-center gap-20 fixed left-0 top-0 shadow-xl bg-white">
        <img src="/doordash-logo.svg"  className="w-70 hidden md:block"/>

          {/*mobile screen*/}
        <div className="lg:hidden border flex items-center gap-2 rounded-full p-2">
          <img src="/icons8-search-30.png" className="h-7" />
          <input
          placeholder=" Enter delivery address"
          className="placeholder:text-black placeholder:text-lg outline-none font-bold text-black"
          />
          <button className="bg-red-600 rounded-full p-2">
            <img src="/icons8-arrow-right-24 (1).png " className="w-6"/>
          </button>
        </div>


        <div className=" space-x-4 font-bold flex items-center ">
          <button className="bg-red-500 text-white p-2 rounded-full hidden md:block">Sign In</button>
          <button className="bg-white p-2 rounded full hidden md:block">Sign Up</button>

          <button onClick={()=> setDrawer(true)} className="lg:hidden">
          <img src="/icons8-hamburger-menu-50.png" className="w-6" />
          </button>
        </div>

        {/* nav drawer */}
        {drawer && (
          <div className="bg-white rounded-tl-xl rounded-bl-xl h-screen fixed top-0 right-0 w-[24w] shadow-2xl font-bold p-12 flex gap-4">
            <button className="self-end" onClick={()=>setDrawer(false)} >X</button>
            <ul className="space-y-8">
              <li>Home</li>
              <li>About</li>
              <li>Contact</li>
              <li>Shop</li>
            </ul>

          </div>
        )}


        

      </nav>
      {/* her0  */}
      <header className="bg-[url('/hero_desktop.png')] bg-cover bg-center h-[90vh] flex justify-center items-center lg:p-2 p-40">
        <div className="text-white items-center flex flex-col gap-2 text-center">
          <p className="font-extrabold text-4xl">
            $0 DELIVERY FEE ON FIRST ORDER
          </p>
          <p className="text-sm font-bold">Other fees apply</p>
          <span className="bg-white p-4 rounded-full flex items-center gap-4 border-4 my-6" >
            <img src="/location-pin-enabled-line.svg" className="w-5"/>
            <input placeholder="Enter delivery address" 
            className="text-black w-60" 
            />
            <button  className="bg-red-600 rounded-full p-2">
              <img src='/icons8-arrow-right-24 (1).png'/>
            </button>
          </span>

          <button className="bg-white text-black p-4 rounded-full font-semibold hidden lg:flex gap-3 items-center">
              <img src="/icons8-person-24.png"/>Sign in for saved address
            </button>
            
        <div className="flex items-center w-max gap-2 lg:hidden">
          <button className="bg-white text-black p-4 rounded-full font-bold gap-2 text-lg flex">
            <img src="/icons8-person-24.png"/>
            <p>Login</p>
          </button>
          <button className="bg-white text-black p-4 rounded-full font-bold gap-2  text-lg flex"> 
            <img src="/location-pointer-fill.svg"/>
            <p>Use current location</p>

          </button>

        </div>
        </div>

      </header>
    </div>
  );
}
