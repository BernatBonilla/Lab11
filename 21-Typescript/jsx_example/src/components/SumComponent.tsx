import * as React from 'react';

function SumComponent() {
  const [num1, setNum1] = React.useState<number>(0);
  const [num2, setNum2] = React.useState<number>(0);
  const [sum, setSum] = React.useState<number>(0);

  const calculateSum = () => {
    // ensure numeric addition
    setSum(num1 + num2);
  };

  return React.createElement(
    'div',
    null,
    React.createElement('br', null),
    React.createElement('input', {
      type: 'number',
      value: num1,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setNum1(Number(e.target.value))
    }),
    React.createElement('input', {
      type: 'number',
      value: num2,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setNum2(Number(e.target.value))
    }),
    React.createElement('button', { onClick: calculateSum }, 'Calculate Sum'),
    React.createElement('p', null, `Sum: ${sum}`)
  );
}

 

export default SumComponent;
