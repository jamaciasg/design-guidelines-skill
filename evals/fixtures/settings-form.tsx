// Synthetic fixture for eval 3. Not real DragoNote code.
export function ProfileForm() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  return (
    <form>
      <input
        placeholder="Name"
        style={{ height: 30 }}
        onChange={(e) => {
          setName(e.target.value);
          setError(e.target.value.length < 2 ? 'Invalid' : '');
        }}
      />
      <input placeholder="Email" style={{ height: 30 }} />
      {error ? <span style={{ color: 'red' }}>{error}</span> : null}
      <button disabled={Boolean(error)}>Submit</button>
    </form>
  );
}
