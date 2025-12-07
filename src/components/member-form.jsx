import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function MemberForm({ open, onClose, onSave, editing = null, team }) {
  const [form, setForm] = useState({ name: "", role: "", email: "", managerId: null });

  useEffect(() => {
    if (editing) setForm(editing);
    else setForm({ name: "", role: "", email: "", managerId: null });
  }, [editing, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h3 className="font-semibold mb-2">{editing ? 'Редактировать сотрудника' : 'Добавить сотрудника'}</h3>
        <div className="space-y-3">
          <input value={form.name} onChange={(e)=>setForm(f=>({...f,name:e.target.value}))} placeholder="Имя" className="w-full border px-3 py-2 rounded-md" />
          <input value={form.role} onChange={(e)=>setForm(f=>({...f,role:e.target.value}))} placeholder="Роль" className="w-full border px-3 py-2 rounded-md" />
          <input value={form.email} onChange={(e)=>setForm(f=>({...f,email:e.target.value}))} placeholder="Email" className="w-full border px-3 py-2 rounded-md" />
          <select value={form.managerId||""} onChange={(e)=>setForm(f=>({...f, managerId: e.target.value? Number(e.target.value):null}))} className="w-full border px-3 py-2 rounded-md">
            <option value="">Нет менеджера</option>
            {team.map(t=> <option key={t.id} value={t.id}>{t.name} — {t.role}</option>)}
          </select>
          <div className="flex justify-end gap-2">
            <button onClick={onClose} className="px-3 py-2 border rounded-md">Отмена</button>
            <button onClick={()=>onSave(form)} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Сохранить</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}