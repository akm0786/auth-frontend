import { useState } from 'react';
     import axios from 'axios';
     import { useNavigate } from 'react-router-dom';

     function Signup() {
       const [name, setName] = useState('');
       const [email, setEmail] = useState('');
       const [password, setPassword] = useState('');
       const [message, setMessage] = useState('');
       const navigate = useNavigate();

       const handleSignup = async () => {
         try {
           const response = await axios.post('http://localhost:4001/api/users/signup', {
             name,
             email,
             password,
           }, { withCredentials: true });
           setMessage(response.data.message);
           setTimeout(() => navigate('/signin'), 2000); // Redirect to signin after success
         } catch (error) {
           setMessage(error.response?.data?.message || 'Signup failed');
         }
       };

       return (
         <div className="min-h-screen flex items-center justify-center bg-gray-100">
           <div className="bg-white p-8 rounded shadow-md w-96">
             <h2 className="text-xl font-bold mb-4">Sign Up</h2>
             <input
               type="text"
               placeholder="Name"
               className="w-full p-2 mb-2 border rounded"
               value={name}
               onChange={(e) => setName(e.target.value)}
             />
             <input
               type="email"
               placeholder="Email"
               className="w-full p-2 mb-2 border rounded"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
             />
             <input
               type="password"
               placeholder="Password"
               className="w-full p-2 mb-4 border rounded"
               value={password}
               onChange={(e) => setPassword(e.target.value)}
             />
             <button
               className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
               onClick={handleSignup}
             >
               Sign Up
             </button>
             {message && <p className="mt-2 text-center">{message}</p>}
           </div>
         </div>
       );
     }

     export default Signup;