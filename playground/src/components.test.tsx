import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Modal } from './Modal';
import { Tabs } from './Tabs';
import { Disclosure } from './Disclosure';

function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (<>
    <button onClick={() => setOpen(true)}>Open</button>
    <Modal open={open} title="Settings" onClose={() => setOpen(false)}>
      <input aria-label="Name" />
    </Modal>
  </>);
}

test('modal: focus moves in, Tab wraps, Escape closes and focus returns to opener', async () => {
  const user = userEvent.setup();
  render(<ModalDemo />);
  const opener = screen.getByRole('button', { name: 'Open' });
  await user.click(opener);
  expect(screen.getByRole('dialog', { name: 'Settings' })).toBeInTheDocument();
  expect(screen.getByLabelText('Name')).toHaveFocus();
  await user.tab();
  expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
  await user.tab();
  expect(screen.getByLabelText('Name')).toHaveFocus();
  await user.tab({ shift: true });
  expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(opener).toHaveFocus();
});

test('tabs: arrows wrap, Home/End jump, only active tab is tabbable, panel follows', async () => {
  const user = userEvent.setup();
  render(<Tabs label="Demo" items={[{ id: 'a', label: 'A', content: 'panel A' }, { id: 'b', label: 'B', content: 'panel B' }, { id: 'c', label: 'C', content: 'panel C' }]} />);
  const [a, b, c] = screen.getAllByRole('tab');
  a.focus();
  expect(a).toHaveAttribute('tabindex', '0');
  expect(b).toHaveAttribute('tabindex', '-1');
  await user.keyboard('{ArrowRight}');
  expect(b).toHaveFocus();
  expect(b).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByText('panel B')).toBeVisible();
  await user.keyboard('{End}');
  expect(c).toHaveFocus();
  await user.keyboard('{ArrowRight}');
  expect(a).toHaveFocus();
  await user.keyboard('{ArrowLeft}');
  expect(c).toHaveFocus();
  await user.keyboard('{Home}');
  expect(a).toHaveFocus();
});

test('disclosure: Enter and Space toggle aria-expanded', async () => {
  const user = userEvent.setup();
  render(<Disclosure summary="More">hidden text</Disclosure>);
  const btn = screen.getByRole('button', { name: 'More' });
  expect(btn).toHaveAttribute('aria-expanded', 'false');
  btn.focus();
  await user.keyboard('{Enter}');
  expect(btn).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('hidden text')).toBeVisible();
  await user.keyboard(' ');
  expect(btn).toHaveAttribute('aria-expanded', 'false');
});
