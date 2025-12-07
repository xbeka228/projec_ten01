export function RoleStats({ team }) {
  const counts = team.reduce((acc, m) => {
    acc[m.role] = (acc[m.role] || 0) + 1; return acc;
  }, {});
  return (
    <div>
      <h4 className="font-medium mb-2">Роли</h4>
      <ul className="space-y-1 text-sm">
        {Object.entries(counts).map(([role, cnt]) => (
          <li key={role} className="flex justify-between"><span>{role}</span><span className="font-semibold">{cnt}</span></li>
        ))}
      </ul>
    </div>
  );
}