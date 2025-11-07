import { useFormStatus } from 'react-dom';
import './App.css'
import { useEffect } from 'react';

function Submit() {
  const {pending, data, method, action} = useFormStatus();

  useEffect(() => {
    console.log('[useFormStatus] pending:')
    console.log(pending);

    console.log('[useFormStatus] data:');
    console.log(data);

    console.log('[useFormStatus] method:');
    console.log(method);

    console.log('[useFormStatus] action:');
    console.log(action);
  }, [pending, data, method, action]);

  return (
    <>
      <button type="submit" disabled={pending}>submit</button>
      {pending && <p>送信中</p>}
    </>
  );
}

function App() {
  const onSubmit = (data: FormData): Promise<void> => {
    console.log('[onsubmit] fire');
    console.log('[onsubmit] data');
    console.log(data);
    return new Promise(resolve => setTimeout(resolve, 1000));
  }

  return (
    <>
      <form action={onSubmit}>
        <Submit />
      </form>
    </>
  )
}

export default App
