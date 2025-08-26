import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [assets, setAssets] = useState([]);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    const res = await axios.get('http://localhost:5000/assets');
    setAssets(res.data);
  }

  const addAsset = async () => {
    await axios.post('http://localhost:5000/assets', { name, location });
    setName(''); setLocation('');
    fetchAssets();
  }

  return (
    <div style={{padding:'20px'}}>
      <h2>Maintenance Management</h2>
      <input placeholder="Asset Name" value={name} onChange={e=>setName(e.target.value)}/>
      <input placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)}/>
      <button onClick={addAsset}>Add Asset</button>
      <ul>
        {assets.map(a => <li key={a.id}>{a.name} - {a.location}</li>)}
      </ul>
    </div>
  );
}

export default App;
