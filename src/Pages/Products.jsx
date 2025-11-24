import { useEffect, useState } from 'react';
import Canvas from '../Components/Canvas'
import axios from 'axios'
import Card from 'react-bootstrap/Card';
import Pagination from '../Components/Pagination';

const Products = () => {

    const [recipes, setRecipes] = useState([]);
    console.log(recipes);

    const [currentPage, setCurrentPage] = useState(1)
    console.log(currentPage);
    

    const productPerPage = 3
    let endingIndex = currentPage * productPerPage
    let startingIndex = endingIndex - productPerPage
    let currentProduct = recipes.slice(startingIndex, endingIndex)

    useEffect(() => {
        axios.get("https://dummyjson.com/recipes").then(res => setRecipes(res.data.recipes))
            .catch(err => console.error(err));

    }, []);

    return (
        <>
            <div className='p-4'>
                <div className='row'>
                    <Canvas />
                    <div className='col-8 '>
                        <h1 className='fw-bold mb-5'>Products</h1>
                        {recipes.length > 0 ?
                            <div>
                                <div className='d-flex flex-wrap gap-4 mb-5'>
                                {currentProduct.map((recipe, index) => (
                                    <Card key={index} className='shadow rounded-5' style={{ width: '18rem', overflow: 'hidden' }}>
                                        <Card.Img variant="top" src={recipe.image} />
                                        <Card.Body>
                                            <Card.Title>{recipe.name}</Card.Title>
                                            <Card.Text>
                                                Cuisine : {recipe.cuisine} <br />
                                                Cook Time : {recipe.cookTimeMinutes} <br />
                                                Difficulty : {recipe.difficulty} <br />
                                            </Card.Text>
                                        </Card.Body>
                                    </Card>
                                ))}
                            </div>
                                <Pagination  totalRecipes={recipes.length} setCurrentPage={setCurrentPage} productPerPage={productPerPage} currentPage={currentPage} />
                            </div>
                            : <h1 className='opacity-75'>No Recipes Found</h1>}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Products