import { OrgNode } from './org-node'

export function OrgTree({ tree = [], onEdit }) {
  return (
    <div className="overflow-auto">
      <ul className="pl-0">
        {tree.map((n) => (
          <OrgNode key={n.id} node={n} onEdit={onEdit} level={0} />
        ))}
      </ul>
    </div>
  );
}