import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { apiurl } from '../api/url';
import { Card, Col, Container, Row } from 'react-bootstrap';

const url = apiurl;

const FormData = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        axios.get(url, data)
            .then((res) => {
                console.log("Response:", res);
                setData(res.data)
            })
            .catch((err) => {
                console.log(err);
            })

    }, [])
    return (
        <>
            <Container>
                <Row>
                    {
                        data.map((data,idx) => (
                             <Col key={idx} lg={4} className='mb-2'>
                            <Card>
                                <Card.Body  style={{backgroundColor: 'plum'}}>
                                    <Card.Title>Title: {data.title}</Card.Title>
                                    <Card.Text>
                                        Description: {data.desc}
                                    </Card.Text>
                                    <Card.Text>Duration: {data.duration}</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        ))
                    }
                       
                </Row>
            </Container>

        </>
    )
}

export default FormData