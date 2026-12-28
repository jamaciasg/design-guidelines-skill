// Synthetic fixture for eval 4. Not real DragoNote code.
export function QuietModeToggle() {
  const [on, setOn] = useState(false);
  return (
    <div onClick={() => setOn((v) => !v)} style={{ width: 28, height: 16 }}>
      <span style={{ marginLeft: on ? 12 : 0, display: 'inline-block', width: 16, height: 16 }} />
    </div>
  );
}
