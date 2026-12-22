import BottomSheet from './BottomSheet';
import Button from './Button';

export default function Confirm({ title, text, action, onConfirm, onClose }) {
  return (
    <BottomSheet title={title} onClose={onClose}>
      <p className="text-body text-muted">{text}</p>
      <div className="mt-5 grid gap-2">
        <Button variant="accent" onClick={() => { onConfirm(); onClose(); }}>{action}</Button>
        <Button onClick={onClose}>Cancelar</Button>
      </div>
    </BottomSheet>
  );
}
