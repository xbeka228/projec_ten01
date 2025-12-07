export function RecentActivity({ team, projects }) {
  return (
    <div>
      <h4 className="font-medium mb-2">Недавняя активность</h4>
      <ul className="text-sm text-slate-600 space-y-2">
        <li>Добавлено сотрудников: {team.length}</li>
        <li>Активных проектов: {projects.length}</li>
        <li>Последняя синхронизация: локально</li>
      </ul>
    </div>
  );
}