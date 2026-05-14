import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { exportCSV } from './components/export-csv'
import { MemberForm } from './components/member-form'
import { OrgTree } from './components/org-tree'
import { ProjectForm } from './components/project-form'
import { RecentActivity } from './components/recent-activity'
import { RoleStats } from './components/role-stats'
import { useLocalStorage } from './components/use-local-storage'
import logo from './img1.svg.png'

const sampleTeam = [
    { id: 1, name: "Бекжан К.", role: "Директор", email: "xbeka228@gmail.com", managerId: null },
    { id: 2, name: "Вадим Г.", role: "Тех. Директор", email: "vadim@gmail.com", managerId: 1 },
    { id: 3, name: "Владимир К.", role: "Логист", email: "vladimir@gmail.com", managerId: 2 },
    { id: 4, name: "Дмитрий С.", role: "Инженер", email: "dima@gmail.com", managerId: 2 },
    { id: 5, name: "Ян Л.", role: "Фин. Директор", email: "yan@gmail.com", managerId: 1 },
];

const sampleProjects = [
    { id: 1, name: "Перевозка Меди", ownerId: 3, status: "В процессе", budget: 4500000 },
    { id: 2, name: "Плавление Труб", ownerId: 4, status: "В плане", budget: 320000 },
];

export default function Authenticated() {
    const [team, setTeam] = useLocalStorage("bp_team", sampleTeam);
    const [projects, setProjects] = useLocalStorage("bp_projects", sampleProjects);
    const [_, setAuth] = useLocalStorage("authenticated");
    const [query, setQuery] = useState("");
    const [selectedTab, setSelectedTab] = useState("dashboard");
    const [showMemberForm, setShowMemberForm] = useState(false);
    const [editingMember, setEditingMember] = useState(null);
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);

    const findName = (id) => team.find((t) => t.id === id)?.name || "—";

    function addOrUpdateMember(member) {
        if (member.id) {
            setTeam((t) => t.map((m) => (m.id === member.id ? member : m)));
        } else {
            const id = Date.now();
            setTeam((t) => [...t, { ...member, id }]);
        }
        setShowMemberForm(false);
        setEditingMember(null);
    }

    function removeMember(id) {
        if (!confirm("Удалить сотрудника?")) return;
        setTeam((t) => t.filter((m) => m.id !== id));
        setProjects((p) => p.map((pr) => (pr.ownerId === id ? { ...pr, ownerId: null } : pr)));
    }

    function addOrUpdateProject(proj) {
        if (proj.id) {
            setProjects((p) => p.map((x) => (x.id === proj.id ? proj : x)));
        } else {
            const id = Date.now();
            setProjects((p) => [...p, { ...proj, id }]);
        }
        setShowProjectForm(false);
        setEditingProject(null);
    }

    function removeProject(id) {
        if (!confirm("Удалить заказ?")) return;
        setProjects((p) => p.filter((x) => x.id !== id));
    }

    const filteredTeam = team.filter(
        (m) => m.name.toLowerCase().includes(query.toLowerCase()) || m.role.toLowerCase().includes(query.toLowerCase())
    );

    function buildTree(rootId = null) {
        return team
            .filter((m) => m.managerId === rootId)
            .map((m) => ({ ...m, children: buildTree(m.id) }));
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <header className="bg-white shadow-sm sticky top-0 z-20">
                <div className="mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src={logo} alt="logo" className="w-50 h-19" />
                        <div>
                            <h1 className="text-lg font-semibold"></h1>
                            <p className="text-xs text-slate-500">Управление структурами, заказами</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Поиск сотрудника или роли..."
                            className="border rounded-md px-3 py-2 text-sm"
                        />
                        <button onClick={() => { setShowMemberForm(true); setEditingMember(null); }} className="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm">Добавить сотрудника</button>
                        <button onClick={() => { setShowProjectForm(true); setEditingProject(null); }} className="bg-emerald-600 text-white px-3 py-2 rounded-md text-sm">Новый заказ</button>
                        <button onClick={() => {
                            setAuth(false)
                            window.location.reload()
                        }} className="bg-red-600 text-white px-3 py-2 rounded-md text-sm">Выйти</button>
                    </div>
                </div>
            </header>

            <main className="mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
                <aside className="lg:col-span-1 bg-white rounded-2xl p-4 shadow-sm">
                    <nav className="space-y-2">
                        <button onClick={() => setSelectedTab("dashboard")} className={`w-full text-left px-3 py-2 rounded-md ${selectedTab === 'dashboard' ? 'bg-slate-100' : ''}`}>Главное</button>
                        <button onClick={() => setSelectedTab("org")} className={`w-full text-left px-3 py-2 rounded-md ${selectedTab === 'org' ? 'bg-slate-100' : ''}`}>Орг. структура</button>
                        <button onClick={() => setSelectedTab("team")} className={`w-full text-left px-3 py-2 rounded-md ${selectedTab === 'team' ? 'bg-slate-100' : ''}`}>Команда</button>
                        <button onClick={() => setSelectedTab("projects")} className={`w-full text-left px-3 py-2 rounded-md ${selectedTab === 'projects' ? 'bg-slate-100' : ''}`}>Заказы</button>
                        <button onClick={() => setSelectedTab("settings")} className={`w-full text-left px-3 py-2 rounded-md ${selectedTab === 'settings' ? 'bg-slate-100' : ''}`}>Настройки</button>
                    </nav>
                </aside>

                <section className="lg:col-span-3">
                    <AnimatePresence mode="wait">
                        {selectedTab === "dashboard" && (
                            <motion.div key="dashboard" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-white p-4 rounded-2xl shadow-sm">
                                        <h3 className="text-sm text-slate-500">Сотрудников</h3>
                                        <p className="text-2xl font-semibold">{team.length}</p>
                                    </div>
                                    <div className="bg-white p-4 rounded-2xl shadow-sm">
                                        <h3 className="text-sm text-slate-500">Заказов</h3>
                                        <p className="text-2xl font-semibold">{projects.length}</p>
                                    </div>
                                    <div className="bg-white p-4 rounded-2xl shadow-sm">
                                        <h3 className="text-sm text-slate-500">Бюджет (всего)</h3>
                                        <p className="text-2xl font-semibold">{projects.reduce((s, p) => s + Number(p.budget || 0), 0)} ₸</p>
                                    </div>
                                </div>

                                <div className="bg-white p-4 rounded-2xl shadow-sm">
                                    <h3 className="text-base font-semibold mb-3">Текущее распределение ролей</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <RoleStats team={team} />
                                        <RecentActivity team={team} projects={projects} />
                                    </div>
                                </div>

                            </motion.div>
                        )}

                        {selectedTab === "org" && (
                            <motion.div key="org" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-white p-6 rounded-2xl shadow-sm">
                                <h2 className="text-lg font-semibold mb-4">Орг. структура</h2>
                                <OrgTree tree={buildTree(null)} onEdit={(m) => { setEditingMember(m); setShowMemberForm(true); }} />
                            </motion.div>
                        )}

                        {selectedTab === "team" && (
                            <motion.div key="team" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-white p-6 rounded-2xl shadow-sm">
                                <h2 className="text-lg font-semibold mb-4">Команда</h2>
                                <div className="space-y-2">
                                    {filteredTeam.map((m) => (
                                        <div key={m.id} className="flex items-center justify-between border rounded-md p-3">
                                            <div>
                                                <div className="font-medium">{m.name}</div>
                                                <div className="text-xs text-slate-500">{m.role} • {m.email}</div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button onClick={() => { setEditingMember(m); setShowMemberForm(true); }} className="text-sm px-2 py-1 border rounded-md">Ред.</button>
                                                <button onClick={() => removeMember(m.id)} className="text-sm px-2 py-1 border rounded-md">Удал.</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {selectedTab === "projects" && (
                            <motion.div key="projects" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-white p-6 rounded-2xl shadow-sm">
                                <h2 className="text-lg font-semibold mb-4">Заказы</h2>
                                <div className="space-y-3">
                                    {projects.map((p) => (
                                        <div key={p.id} className="flex items-center justify-between border rounded-md p-3">
                                            <div>
                                                <div className="font-medium">{p.name}</div>
                                                <div className="text-xs text-slate-500">Владелец: {findName(p.ownerId)} • Статус: {p.status}</div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="text-sm">{p.budget} ₸</div>
                                                <button onClick={() => { setEditingProject(p); setShowProjectForm(true); }} className="text-sm px-2 py-1 border rounded-md">Ред.</button>
                                                <button onClick={() => removeProject(p.id)} className="text-sm px-2 py-1 border rounded-md">Удал.</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {selectedTab === "settings" && (
                            <motion.div key="settings" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-white p-6 rounded-2xl shadow-sm">
                                <h2 className="text-lg font-semibold mb-4">Настройки</h2>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between"><div>Экспорт таблицы</div><button onClick={() => exportCSV(team, projects)} className="px-2 py-1 border rounded-md">Скачать</button></div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </section>
            </main>

            <MemberForm
                open={showMemberForm}
                onClose={() => { setShowMemberForm(false); setEditingMember(null); }}
                onSave={addOrUpdateMember}
                editing={editingMember}
                team={team}
            />

            <ProjectForm
                open={showProjectForm}
                onClose={() => { setShowProjectForm(false); setEditingProject(null); }}
                onSave={addOrUpdateProject}
                editing={editingProject}
                team={team}
            />
        </div>
    );
}
