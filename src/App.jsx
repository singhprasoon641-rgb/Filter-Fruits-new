import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const fruits = ['Apple🍎', 'Banana🍌', 'Mango🥭', 'Grapes🍇','Lemon🍋‍🟩','Pineapple🍍','Gavava🍐','orange🍊','Cherry🍒','Pear🍐','Strawberry🍓'];

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredTerms = useMemo(() => {
    return fruits.filter((fruit) =>
      fruit.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className='container'>
      <div className='small_container'>
        <h2>Filter🍋Fruit🍇</h2>
        <input
          type="text"
          className='change'
          placeholder="Search Multiple fruits🍍"
          value={searchTerm}
          onChange={handleChange}
        />
        <ul>
          {filteredTerms.map((fruit, index) => (
            <li key={index}>{fruit}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
