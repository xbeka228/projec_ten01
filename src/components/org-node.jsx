export function OrgNode({ node, onEdit, level }) {
  return (
    <>
      <li className="mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">{node.name.split(' ').map(n => n[0]).slice(0, 2).join('')}</div>
          <div>
            <div className="font-medium">{node.name}</div>
            <div className="text-xs text-slate-500">{node.role}</div>
          </div>
          <div className="ml-auto">
            <button onClick={() => onEdit(node)} className="text-xs px-2 py-1 border rounded-md">Ред.</button>
          </div>
        </div>
      </li>
      {node.children && node.children.length > 0 && (
        <div className="pl-8 mt-3 border-l ml-6">
          {node.children.map((c) => (
            <OrgNode key={c.id} node={c} onEdit={onEdit} level={level + 1} />
          ))}
        </div>
      )}
    </>
  );
}