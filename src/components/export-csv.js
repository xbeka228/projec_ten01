export function exportCSV(team, projects) {
  const rows = [
    ["Type","ID","Name","Role/Status","Email/Owner","ManagerID/Budget"],
    ...team.map(t => ["Member", t.id, t.name, t.role, t.email, t.managerId || ""]),
    ...projects.map(p => ["Project", p.id, p.name, p.status, p.ownerId || "", p.budget || 0])
  ];
  const csv = rows.map(r => r.map(cell => `"${String(cell).replaceAll('"','""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'business_portal_export.csv';
  a.click();
  URL.revokeObjectURL(url);
}

