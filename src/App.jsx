
import './App.css'
import Button from './components/Button'
import Headding from './components/Headding'

function App() {

  return (
    <>





      {/* <div className=" py-5">
        <div className="max-w-330 m-auto bg-teal-500 py-4">
          <div className="flex">
            <div className="logo w-[300px] font-bold uppercase pl-4">React</div>
            <div className="menu ">
              <ul className='flex gap-x-10 uppercase font-bold'>
                <li ><a href="#" className=' hover:text-white'>home</a></li>
                <li><a href="#" className='hover:text-white'>about</a></li>
                <li><a href="#" className='hover:text-white'>service</a></li>
                <li><a href="#" className='hover:text-white'>blog</a></li>
                <li><a href="#" className='hover:text-white'>contact</a></li>

              </ul>


            </div>
          </div>
        </div>
      </div> */}











      <h1 className='text-center font-bold text-6xl mt-20 mb-10'> Welcome React</h1>
      <div className='ml-95'>
        <Button Button={"Open"} className={`bg-green-600`} />
        <Button Button={"Colse"} className={`bg-gray-600  text-white`} />
        <Button Button={"Submit"} className={`bg-green-600  text-white`} />
        <Button Button={"Cancle"} className={`bg-red-600`} />
        <Button Button={"Download"} className={`bg-blue-300`} />
        <Button Button={"Start"} className={`bg-yellow-400`} />
      </div>

      {/* <Headding Headding={"FIFA World Cup 2026™"} className={`text-center font-bold text-4xl mt-20 mb-10'`} />
      <Headding Headding={"Brazil VS Norway"} className={`text-center font-bold text-4xl mt-20 mb-10'`} />
      <Headding Headding={"Defeat Al-amin, sir but Win Argentina"} className={`text-center font-bold text-4xl mt-20 mb-10'`} /> */}

      <Headding Headding={"CREATIVE IT INSTITUTE"} className={`text-center font-bold text-2xl mt-20 mb-10'`} />
      <Headding Headding={"CREATIVE IT INSTITUTE"} className={`text-center font-bold text-3xl mt-20 mb-10'`} />
      <Headding Headding={"CREATIVE IT INSTITUTE"} className={`text-center font-bold text-4xl mt-20 mb-10'`} />
      <Headding Headding={"CREATIVE IT INSTITUTE"} className={`text-center font-bold text-5xl mt-20 mb-10'`} />
       











    </>
  )
}

export default App
