import { Link } from 'react-router-dom';

     function Home() {
       return (
         <div className="min-h-screen flex items-center justify-center bg-gray-100">
           <div className="bg-white p-8 rounded shadow-md">
             <h1 className="text-2xl font-bold mb-4">Welcome to Auth App</h1>
             <div className="flex gap-4">
               <Link to="/signup" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Sign Up</Link>
               <Link to="/signin" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Sign In</Link>
             </div>
           </div>
         </div>
       );
     }

     export default Home;