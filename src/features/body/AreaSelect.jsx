import Select from '../../shared/ui/Select';
import { GROUPS } from './data/catalog';
import { MUSCLES } from './data/muscles';
import { groupArea } from './exercises';

// Elige un músculo, un grupo o todo ('').
export default function AreaSelect({ value, onChange }) {
  return (
    <Select label="Músculo" value={value} onChange={onChange}>
      <option value="">Todos</option>
      {Object.entries(GROUPS).map(([id, group]) => (
        group.muscles.length === 1 ? (
          <option key={id} value={group.muscles[0]}>{group.name}</option>
        ) : (
          <optgroup key={id} label={group.name}>
            <option value={groupArea(id)}>{group.name}: todo</option>
            {group.muscles.map(muscle => <option key={muscle} value={muscle}>{MUSCLES[muscle]}</option>)}
          </optgroup>
        )
      ))}
    </Select>
  );
}
