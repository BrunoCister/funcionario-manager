import "./UpdateFuncionario.css"
import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router";

const UpdateFuncionario = ()=>{

    const {id} = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
            nome: "",
            email: "",
            setor: ""
        });
    
        const handleInputChange = (event) =>{
            const {name, value} = event.target;
            setFormData({
                ...formData,
                [name]:value,
            })
        };

    useEffect(() =>{
        const fetchFuncionario = async () =>{
            try {
                const response = await fetch(`http://localhost:8080/api/funcionario/${id}`);
                const data = await response.json();
                setFormData(data);
            } catch (error) {
                console.error("Erro ao buscar funcionário:", error.message);
            }
        }
        
        fetchFuncionario();
    }, [id]);

    const handleSubmit = async (e) =>{
        e.preventDefault();

        try {
            const response = await fetch(`http://localhost:8080/api/funcionario/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        const data = await response.json();
        console.log("Funcionário atualizado", data);

        navigate("/")
    } catch (error) {
        console.error("Erro ao atualizar funcionário", error.message);
    }}

    return (
        <>
            <div className="center-form">
                <h1>Atualizar Funcionário</h1>
                <Form onSubmit={handleSubmit}>
                    <Form.Group controlId="formBasicName">
                        <Form.Control type="text" name="nome" placeholder="Escreva o nome" value={formData.nome} onChange={handleInputChange} />
                    </Form.Group>

                    <Form.Group controlId="formBasicName">
                        <Form.Control type="email" name="email" placeholder="Escreva o email" value={formData.email} onChange={handleInputChange} />
                    </Form.Group>

                    <Form.Group controlId="formBasicName">
                        <Form.Control type="text" name="setor" placeholder="Escreva o setor" value={formData.setor} onChange={handleInputChange} />
                    </Form.Group>

                    <Button variant="primary" type="submit" className="w-100">Atualizar Funcionário</Button>
                </Form>
            </div>
        </>
    )
}

export default UpdateFuncionario;