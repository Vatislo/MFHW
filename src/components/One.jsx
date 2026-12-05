import { useState, memo } from 'react';

const RegularComponent = memo(({ name }) => {
  console.log('RegularComponent перерисован');
  return <div>Привет, {name}!</div>;
});


export function One() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('Иван');

  return (
    <div>
      <h1>Демонстрация React.memo</h1>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setCount(count + 1)}>
          Увеличить счетчик: {count}
        </button>
        <button onClick={() => setName(name === 'Иван' ? 'Мария' : 'Иван')}>
          Сменить имя: {name}
        </button>
      </div>

      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ border: '2px solid red', padding: '10px' }}>
          <h3>Обычный компонент:</h3>
          <RegularComponent name={name} />
        </div>
      </div>
    </div>
  );
}