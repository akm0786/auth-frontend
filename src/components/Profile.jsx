import { useState, useEffect } from 'react';
     import axios from 'axios';
     import { useNavigate } from 'react-router-dom';

     function Profile() {
       const [profileData, setProfileData] = useState(null);
       const [message, setMessage] = useState('');
       const navigate = useNavigate();

       useEffect(() => {
         const fetchProfile = async () => {
           try {
             const response = await axios.get('http://localhost:4001/api/users/profile', {
               withCredentials: true,
             });
             setProfileData(response.data.data);
           } catch (error) {
             setMessage(error.response?.data?.message || 'Failed to load profile');
             if (error.response?.status === 401) {
               navigate('/signin'); // Redirect if not logged in
             }
           }
         };
         fetchProfile();
       }, [navigate]);

       const handleLogout = async () => {
         try {
           await axios.post('http://localhost:4001/api/users/logout', {}, {
             withCredentials: true,
           });
           setMessage('Logged out successfully');
           setTimeout(() => navigate('/'), 2000); // Redirect to home
         } catch (error) {
           setMessage(error.response?.data?.message || 'Logout failed');
         }
       };

       return (
         <div className="min-h-screen flex items-center justify-center bg-gray-100">
           <div className="bg-white p-8 rounded shadow-md w-96">
             <h2 className="text-xl font-bold mb-4">Profile</h2>
             {profileData ? (
               <div className="mb-4">
                 <p>Email: {profileData.email}</p>
                 <p>User ID: {profileData.userId}</p>
               </div>
             ) : (
               <p>Loading profile...</p>
             )}
             <button
               className="w-full bg-red-500 text-black p-2 rounded border-1 hover:bg-red-600"
               onClick={handleLogout}
             >
               Logout
             </button>
             {message && <p className="mt-2 text-center">{message}</p>}
           </div>
         </div>
       );
     }

     export default Profile;