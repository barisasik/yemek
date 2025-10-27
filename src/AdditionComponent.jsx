import React, { useState } from 'react';

function AdditionComponent() {
  const [number1, setNumber1] = useState(0);
  const [number2, setNumber2] = useState(0);
  const [result, setResult] = useState(0);

  const handleAddition = () => {
    const sum = parseFloat(number1) + parseFloat(number2);
    setResult(sum);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Toplama İşlemi</h2>

      <div style={{ marginBottom: '10px' }}>
        <label>İlk Sayı: </label>
        <input
          type="number"
          value={number1}
          onChange={(e) => setNumber1(e.target.value)}
          style={{ marginLeft: '10px', padding: '5px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>İkinci Sayı: </label>
        <input
          type="number"
          value={number2}
          onChange={(e) => setNumber2(e.target.value)}
          style={{ marginLeft: '10px', padding: '5px' }}
        />
      </div>

      <button
        onClick={handleAddition}
        style={{
          padding: '10px 20px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        Topla
      </button>

      <div style={{
        marginTop: '20px',
        padding: '10px',
        backgroundColor: '#f0f0f0',
        borderRadius: '4px'
      }}>
        <strong>Sonuç: {result}</strong>
      </div>
    </div>
  );
}

export default AdditionComponent;
