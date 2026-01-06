import { useState } from "react";
import "./AddFuncionario.css"
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";

const AddFuncionario = () =>{
    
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

    const navigate = useNavigate();
    
    const handleSubmit = async (e) =>{
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:8080/api/funcionario", {
                method : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            console.log("Funcionario criado", data);
            navigate("/")
        } catch (error) {
            console.log("Erro ao criar funcionario", error.message);
        }
    }

    return (
        <>
            <div className="center-form">
                <h1>Adicionar Novo Funcionário</h1>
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

                    <Button variant="primary" type="submit" className="w-100">Adicionar Funcionário</Button>
                </Form>
            </div>
        </>
    )
}

export default AddFuncionario;