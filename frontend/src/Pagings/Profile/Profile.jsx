
import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Contest/storecontacts'

const Profile = () => {
 
  const { user } = React.useContext(StoreContext);
  

  if (!user) {
    return (
        <div className="min-h-[70vh] flex item-center justify-center text-x1 font-semibold" >
            please login to view your profile
        </div>
    )
  }
     return (
    <div className="min-h-[80vh] bg-white dark:bg-slate-900 py-7 px-12">
      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-500 rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">
          My Profile
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-gray-500 mb-1">Full Name</label>
            <div className="w-full rounded-lg border px-4 py-3 bg-gray-50 dark:bg-slate-700 dark:text-white">
              {user.fullName || "Not available"}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-500 mb-1">Email</label>
            <div className="w-full rounded-lg border px-4 py-3 bg-gray-50 dark:bg-slate-700 dark:text-white">
              {user.email || "Not available"}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-500 mb-1">Phone</label>
            <div className="w-full rounded-lg border px-4 py-3 bg-gray-50 dark:bg-slate-700 dark:text-white">
              {user.phone || "Not available"}
            </div>
          </div>

          
          
        </div>
      </div>
    </div>
  );
};

export default Profile;
  
  