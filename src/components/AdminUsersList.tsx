import React, { useState } from 'react';
import { Users, Lock, KeyRound, ShieldAlert, Trash2 } from 'lucide-react';

interface OwnerOnlyProps {
  currentUserRole?: 'OWNER' | 'ADMIN' | 'STAFF';
}

export const AdminUsersList: React.FC<OwnerOnlyProps> = ({ currentUserRole = 'OWNER' }) => {
  const [ownerPin, setOwnerPin] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // የተመዘገቡ ደንበኞች መረጃ
  const [users, setUsers] = useState([
    { id: '1', name: 'እየሩሳሌም ተስፋዬ', email: 'yerus@gmail.com', joinedDate: '2026-07-28', status: 'Active' },
    { id: '2', name: 'አበበ በቀለ', email: 'abebe@yahoo.com', joinedDate: '2026-08-01', status: 'Active' },
  ]);

  // አድሚን ከሆነ በ English ይከለክለዋል
  if (currentUserRole !== 'OWNER') {
    return (
      <div className="bg-[#0F0F0F] border border-red-900/40 rounded-3xl p-8 text-center space-y-4">
        <ShieldAlert className="w-12 h-12 text-red-500 mx-auto animate-bounce" />
        <h3 className="text-xl font-bold text-red-500 font-mono uppercase tracking-wider">Access Denied</h3>
        <p className="text-xs text-stone-400 max-w-md mx-auto">
          This section is strictly restricted to the Store Owner only. Unauthorized access is not permitted.
        </p>
      </div>
    );
  }

  // 🔴 PIN Check Function (Password: 0909)
  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ownerPin === '0909') {
      setIsUnlocked(true);
      setErrorMessage('');
    } else {
      setErrorMessage('Access Denied: Invalid PIN Password!');
    }
  };

  // 🔴 ተጠቃሚውን ከሲስተሙ የማስወጣት/የማጥፋት (Remove User) Function
  const handleRemoveUser = (userId: string, userName: string) => {
    const confirmRemove = window.confirm(`እርግጠኛ ነህ ${userName} የሚለውን ተጠቃሚ ከሲስተሙ ማስወጣት ትፈልጋለህ?`);
    if (confirmRemove) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  return (
    <div className="bg-[#0F0F0F] border border-[#C9A227]/30 rounded-3xl p-6 text-white space-y-6 shadow-2xl animate-on-scroll">
      
      {!isUnlocked ? (
        <form onSubmit={handlePinSubmit} className="max-w-md mx-auto py-10 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 border border-[#C9A227] flex items-center justify-center mx-auto text-[#C9A227]">
            <KeyRound className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-serif font-bold text-[#C9A227]">Owner Authentication Required</h3>
            <p className="text-xs text-stone-400 mt-1">
              Please enter your 4-digit Owner PIN code to view registered users.
            </p>
          </div>
          
          <input
            type="password"
            maxLength={4}
            placeholder="****"
            value={ownerPin}
            onChange={(e) => setOwnerPin(e.target.value)}
            className="w-36 bg-black border border-stone-800 text-center text-2xl font-mono text-[#C9A227] rounded-xl py-2.5 focus:border-[#C9A227] outline-none tracking-widest mx-auto block shadow-inner"
          />

          {/* 🔴 የተሳሳተ Password ሲገባ የሚወጣው የ English ስህተት */}
          {errorMessage && (
            <p className="text-xs text-red-500 font-mono font-bold bg-red-950/40 py-2 rounded-lg border border-red-900/50 animate-pulse">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="bg-[#C9A227] hover:bg-[#b08d20] text-black font-bold text-xs px-8 py-3 rounded-xl transition-transform active:scale-95 uppercase tracking-wider cursor-pointer"
          >
            Unlock Portal
          </button>
        </form>
      ) : (
        /* 🔓 Password: 0909 ከተረጋገጠ በኋላ ባለቤቱ የሚቆጣጠርበት ገጽ */
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-stone-800 pb-4">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#C9A227] flex items-center gap-2">
                <Users className="w-6 h-6" /> Owner Portal: Registered Users ({users.length})
              </h3>
              <p className="text-xs text-stone-400 mt-1">የተመዘገቡ ደንበኞችን ኢሜይል ማየትና ማኔጅ ማድረግያ ገጽ</p>
            </div>
            <button
              onClick={() => setIsUnlocked(false)}
              className="bg-stone-900 border border-stone-800 text-xs px-4 py-2 rounded-xl text-stone-400 hover:text-white font-mono cursor-pointer"
            >
              Lock Access
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-stone-300">
              <thead className="bg-stone-900/80 text-[#C9A227] uppercase text-[10px] tracking-wider border-b border-stone-800">
                <tr>
                  <th className="p-3.5">User</th>
                  <th className="p-3.5">Email Address</th>
                  <th className="p-3.5">Joined Date</th>
                  <th className="p-3.5 text-right">Action (ማስወጫ)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/60">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-stone-900/40 transition-colors">
                    <td className="p-3.5 font-bold text-white">{u.name}</td>
                    <td className="p-3.5 font-mono text-stone-300">{u.email}</td>
                    <td className="p-3.5 text-stone-400">{u.joinedDate}</td>
                    <td className="p-3.5 text-right">
                      {/* 🔴 ተጠቃሚውን የማስወጫ/የማጥፊያ አዝራር */}
                      <button
                        onClick={() => handleRemoveUser(u.id, u.name)}
                        className="bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-800/60 px-3 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> አስወጣ (Remove)
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminUsersList;
