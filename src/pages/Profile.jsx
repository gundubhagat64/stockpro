import { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { FaUserCircle, FaEnvelope, FaIdBadge, FaCalendarAlt } from "react-icons/fa";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
    };

    loadUser();
  }, []);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-slate-950 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex justify-center items-center px-4 py-10">
      <div className="w-full max-w-2xl bg-slate-900 rounded-2xl shadow-xl border border-slate-700 p-8">

        <div className="flex flex-col items-center">
          <FaUserCircle className="text-green-400 text-8xl mb-4" />

          <h1 className="text-3xl font-bold text-white">
            {user.email.split("@")[0]}
          </h1>

          <p className="text-slate-400 mt-1">
            StockPro User
          </p>
        </div>

        <div className="mt-8 space-y-5">

          <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-lg">
            <FaEnvelope className="text-green-400 text-xl" />
            <div>
              <p className="text-slate-400 text-sm">Email</p>
              <p className="text-white">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-lg">
            <FaIdBadge className="text-green-400 text-xl" />
            <div>
              <p className="text-slate-400 text-sm">User ID</p>
              <p className="text-white break-all">
                {user.id}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-lg">
            <FaCalendarAlt className="text-green-400 text-xl" />
            <div>
              <p className="text-slate-400 text-sm">Joined On</p>
              <p className="text-white">
                {new Date(user.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;