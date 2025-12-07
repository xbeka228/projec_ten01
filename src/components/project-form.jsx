import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ProjectForm({ open, onClose, onSave, editing = null, team }) {
  const [form, setForm] = useState({ name: "", ownerId: null, status: "Planning", budget: 0 });

  useEffect(() => {
    if (editing) setForm(editing);
    else setForm({ name: "", ownerId: null, status: "Planning", budget: 0 });
  }, [editing, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h3 className="font-semibold mb-2">{editing ? 'Редактировать заказ' : 'Новый заказ'}</h3>
        <div className="space-y-3">
          <input value={form.name} onChange={(e)=>setForm(f=>({...f,name:e.target.value}))} placeholder="Название заказа" className="w-full border px-3 py-2 rounded-md" />
          <select value={form.ownerId||""} onChange={(e)=>setForm(f=>({...f, ownerId: e.target.value? Number(e.target.value):null}))} className="w-full border px-3 py-2 rounded-md">
            <option value="">Нет владельца</option>
            {team.map(t=> <option key={t.id} value={t.id}>{t.name} — {t.role}</option>)}
          </select>
          <select value={form.status} onChange={(e)=>setForm(f=>({...f, status: e.target.value}))} className="w-full border px-3 py-2 rounded-md">
            <option>В плане</option>
            <option>В процессе</option>
            <option>Готово</option>
            <option>На удерживании</option>
          </select>
          <div className="space-y-1">
            <div>Стоимость</div>
            <input value={form.budget} onChange={(e)=>setForm(f=>({...f, budget: Number(e.target.value)}))} placeholder="Бюджет" className="w-full border px-3 py-2 rounded-md" />
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={onClose} className="px-3 py-2 border rounded-md">Отмена</button>
            <button onClick={()=>onSave(form)} className="px-3 py-2 bg-emerald-600 text-white rounded-md">Сохранить</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}