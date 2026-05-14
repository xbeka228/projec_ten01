import { useState } from "react";
import { motion } from "framer-motion";

import { useLocalStorage } from './components/use-local-storage'


export default function Unauthenticated() {
    const [_, setAuth] = useLocalStorage("authenticated");

    const [form, setForm] = useState({ login: '', password: '' });

    const onSubmit = (val) => {
      console.log(val)
        if (val.login === 'ceo.login' && val.password === '1234') {
            setAuth(true)
            window.location.reload()
        }
    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl p-6 w-full max-w-md">
                <h3 className="font-semibold mb-2">Логин</h3>
                <div className="space-y-3">
                  <input value={form.login} onChange={(e)=>setForm(f=>({...f,login:e.target.value}))} placeholder="Логин" className="w-full border px-3 py-2 rounded-md" />
                  <input type="password" value={form.password} onChange={(e)=>setForm(f=>({...f,password:e.target.value}))} placeholder="Пороль" className="w-full border px-3 py-2 rounded-md" />
                  <div className="flex justify-end gap-2">
                    <button onClick={()=> onSubmit(form)} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Войти</button>
                  </div>
                </div>
              </motion.div>
            </div> 
    );
}
