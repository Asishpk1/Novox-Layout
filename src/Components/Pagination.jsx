import React from 'react'

const Pagination = ({totalRecipes,setCurrentPage,productPerPage,currentPage}) => {

    let pages = []
    for (let i = 1; i <= Math.ceil(totalRecipes / productPerPage); i++) {
        pages.push(i)
    }

  return (
    <>
    <div className='d-flex justify-content-center flex-wrap gap-2'>
        {pages.length>0 &&
        pages.map((page,index)=>(
            <button onClick={()=>setCurrentPage(page)} className={`btn btn-secondary me-2 ${currentPage == page ? 'active' : ''}`} key={index}>{page}</button>
        )) }
    </div>
    </>
  )
}

export default Pagination