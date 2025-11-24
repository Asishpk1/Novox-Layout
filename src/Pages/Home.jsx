import Canvas from '../Components/Canvas'

const Home = () => {
  return (
    <>
            <div className='p-4'>
                <div className='row'>
                    <Canvas/>
                    <div className='col-7'>
                        <h1 className='fw-bold'>Welcome to Home</h1>
                    </div>
                </div>
            </div>
        </>
  )
}

export default Home