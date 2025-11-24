import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { Link } from 'react-router-dom';
import Canvas from '../Components/Canvas';



const Dashboard = () => {

    return (
        <>
            <div className='p-4'>
                <div className='row'>
                    <Canvas/>
                    <div className='col-7'>
                        <h1 className='fw-bold'>Welcome to Dashboard</h1>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Dashboard