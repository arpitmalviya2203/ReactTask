
import './App.css';
import { useEffect,useState } from 'react';
import ProductContext from './ProductContext.jsx';
import MainContainer from './MainContainer';


function App() {

  const [data,setData] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    async function callApi(url) {
      const apiData = await fetch(url);
      const jsonData = await apiData.json();
      setData(jsonData);
    }

    callApi("https://jsonplaceholder.typicode.com/posts");

    console.log(data);

    const loadingTimer = setTimeout(()=>{
      setLoading(false)
    },5000);

    return ()=> clearTimeout(loadingTimer);

  },[])

  return (
    <div className="App">
      {loading ? (
        <h3 >Loading...</h3>
      ):
      (<ProductContext.Provider value={{ data,setData}}>
         <MainContainer />
      </ProductContext.Provider>)
      }
   
    </div>
  );
}

export default App;
