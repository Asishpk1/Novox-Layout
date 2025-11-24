import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Canvas = () => {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const navigate = useNavigate()

    const Logout = () =>{
        toast.success("Successfully Logged Out")
        setTimeout(() => {
            navigate('/')
        }, 1000);
    }
    return (
        <>
            <div className='col-3'>
                <Button variant="primary" size='sm' onClick={handleShow}>
                    <i className="fa-solid fa-bars"></i>
                </Button>

                <Offcanvas show={show} onHide={handleClose} style={{ width: '300px' }}>
                    <Offcanvas.Header closeButton>
                        <Offcanvas.Title className='fw-bold'>Pages</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body className='d-flex flex-column justify-content-around gap-5 p-4'>
                        <div className='d-flex flex-column gap-5 p-4'>
                            <Link to={'/dashboard'} className='text-decoration-none'>Dashboard <i className='fa-solid fa-arrow-right'></i></Link>
                            <Link to={'/home'} className='text-decoration-none'>Home <i className='fa-solid fa-arrow-right'></i></Link>
                            <Link to={'/services'} className='text-decoration-none'>Services <i className='fa-solid fa-arrow-right'></i></Link>
                            <Link to={'/products'} className='text-decoration-none'>Products <i className='fa-solid fa-arrow-right'></i></Link>
                            <Link to={'/about'} className='text-decoration-none'>About <i className='fa-solid fa-arrow-right'></i></Link>
                            <Link to={'/contact'} className='text-decoration-none'>Contact <i className='fa-solid fa-arrow-right'></i></Link>
                        </div>
                        <div>
                            <button onClick={Logout} className='btn px-5'>Logout</button>
                        </div>
                    </Offcanvas.Body>
                </Offcanvas>
            </div>
        </>
    )
}

export default Canvas