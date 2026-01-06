import { useState, useEffect } from "react";
import Container from "react-bootstrap/Container"
import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import Table from "react-bootstrap/Table"
import Button from "react-bootstrap/Button"
import { useNavigate } from "react-router-dom";

const Dashboard = () =>{
    
    const [funcionarios, setFuncionarios] = useState([]);
    const navigate = useNavigate()

    useEffect( () =>{
        const fetchFuncionarios = async () =>{
            try {
                const response = await fetch("http://localhost:8080/api/funcionario");
                const data = await response.json();

                setFuncionarios(data);
            } catch(error) {
                console.error("Erro ao buscar funcionarios:", error.message);
            }
        }

        fetchFuncionarios();

    }, []);

    const handleDelete = async (funcionario_id) =>{
        try {
            const response = await fetch(`http://localhost:8080/api/funcionario/${funcionario_id}`,{
                method: "DELETE",
            });

            if(response.ok) {
                setFuncionarios((funcionariosAnteriores) =>
                    funcionariosAnteriores.filter((funcionario)=> funcionario.funcionario_id !== funcionario_id))
            }
            
            console.log(`Funcionário com Id ${funcionario_id} deletado com sucesso.`)
        } catch (error) {
            console.error("Erro ao deletar o funcionário:", error.message);
        }
    }

    const handleUpdate = (funcionario_id) =>{
        navigate(`/funcionario/${funcionario_id}`);
    }
    
    return (
        <>
            <Container className="mt-5">
                <Row>
                    <Col>
                        <h1 className="text-center">Funcionários</h1>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Email</th>
                                    <th>Setor</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {funcionarios.map((funcionario) => (
                                    <tr key={funcionario.funcionario_id}>
                                        <td>{funcionario.nome}</td>
                                        <td>{funcionario.email}</td>
                                        <td>{funcionario.setor}</td>
                                        <td>
                                            <Button variant="outline-secondary" onClick={()=> handleUpdate(funcionario.funcionario_id)}>Atualizar</Button>{" "}
                                            <Button variant="outline-danger" onClick={()=> handleDelete(funcionario.funcionario_id)}>Deletar</Button>
                                        </td>
                                    </tr>
                                ))}

                            </tbody>
                        </Table>
                    </Col>
                </Row>

            </Container>
        </>
    )
}

export default Dashboard;