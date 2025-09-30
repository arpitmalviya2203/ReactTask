import React, { useContext } from 'react'
import { useState} from 'react'
import ProductContext from './ProductContext.jsx';
import SingleCard from './SingleCard.jsx';
import './MainContainer.css';

export default function MainContainer() {
    const {data} = useContext(ProductContext);
    const [page,setPage] = useState(1);
    const [pageGroup, setPageGroup] = useState(0);

    const cardsPerPage = 6;
    const lastIndex = page * cardsPerPage;
    const firstIndex = lastIndex - cardsPerPage;
    const currentCards = data.slice(firstIndex,lastIndex);

    const totalPages = Math.ceil(data.length / cardsPerPage);

    const groupSize=3;
    const totalGroups = Math.ceil(totalPages/groupSize);

    const startNum = pageGroup * groupSize + 1;
    const endNum = Math.min(startNum + groupSize - 1,totalPages);

    const pageNumbers = [];

    for(let i = startNum; i<= endNum; i++){
        pageNumbers.push(i);
    }

    const handleNextGroup = () =>{
        if(pageGroup< totalGroups - 1){
            setPageGroup(pageGroup + 1);
            setPage(pageGroup * groupSize + 4)
        }
    };

    const handlePreGroup =() =>{
        if(pageGroup > 0){
            setPageGroup(pageGroup-1);
            setPage((pageGroup-1)* groupSize + 1);
        }
    };


  return (
    <>
    <div className="main-container">
        {currentCards.map((item)=>(
            <SingleCard key={item.id} product={item}/>
        ))}
    </div>

    <div className="pagination">
        <button onClick={handlePreGroup} disabled={pageGroup === 0}>
            &lt;
        </button>

        {pageNumbers.map((num)=>(
            <button key={num} className={page===num? "active" :""} onClick={() => setPage(num)}>{num}</button>
        ))}


        <button onClick={handleNextGroup} disabled={pageGroup === totalGroups-1}>
            &gt;
        </button>

    </div>
    </>
  )
}
