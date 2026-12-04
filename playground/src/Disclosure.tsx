import { useId, useState, type ReactNode } from 'react';

type DisclosureProps = { summary: string; children: ReactNode; defaultOpen?: boolean };

/** WAI-ARIA disclosure: a button with aria-expanded controlling a region. Enter/Space come free from <button>. */
export function Disclosure({ summary, children, defaultOpen = false }: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  return (
    <div>
      <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
        {summary}
      </button>
      <div id={panelId} hidden={!open}>{children}</div>
    </div>
  );
}
