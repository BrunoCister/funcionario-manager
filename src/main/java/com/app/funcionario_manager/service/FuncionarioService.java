package com.app.funcionario_manager.service;

import com.app.funcionario_manager.entity.Funcionario;
import com.app.funcionario_manager.repository.FuncionarioRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FuncionarioService {

    private final FuncionarioRepository funcionarioRepository;

    public FuncionarioService(FuncionarioRepository funcionarioRepository) {

        this.funcionarioRepository = funcionarioRepository;
    }

    public Funcionario adicionarFuncionario(Funcionario funcionario){
        return funcionarioRepository.save(funcionario);
    }

    public List<Funcionario> listarFuncionarios(){
        return funcionarioRepository.findAll();
    }

    public void apagarFuncionario(Long funcionario_id){
        if(!funcionarioRepository.existsById(funcionario_id)){
            throw new EntityNotFoundException("Funcionário com Id " + funcionario_id + " não encontrado.");
        }

        funcionarioRepository.deleteById(funcionario_id);
    }

    public Funcionario buscarFuncionarioPorId(Long funcionario_id){
        return funcionarioRepository.findById(funcionario_id).orElse(null);
    }

    public Funcionario atualizarFuncionario(Long funcionario_id, Funcionario funcionarioNovo){

        Optional<Funcionario> funcionario = funcionarioRepository.findById(funcionario_id);
        Funcionario funcionarioAtualizado = Funcionario.builder()
                .funcionario_id(funcionario.get().getFuncionario_id())
                .nome(funcionarioNovo.getNome() != null ?
                        funcionarioNovo.getNome() : funcionario.get().getNome())
                .email(funcionarioNovo.getEmail() != null ?
                        funcionarioNovo.getEmail() : funcionario.get().getEmail())
                .setor(funcionarioNovo.getSetor() != null ?
                        funcionarioNovo.getSetor() : funcionario.get().getSetor())
                .build();

        return funcionarioRepository.save(funcionarioAtualizado);
    }
}