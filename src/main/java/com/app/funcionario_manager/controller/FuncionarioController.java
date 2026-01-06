package com.app.funcionario_manager.controller;

import com.app.funcionario_manager.entity.Funcionario;
import com.app.funcionario_manager.service.FuncionarioService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class FuncionarioController {

    private final FuncionarioService funcionarioService;

    public FuncionarioController(FuncionarioService funcionarioService) {

        this.funcionarioService = funcionarioService;
    }

    @PostMapping("/funcionario")
    public Funcionario postFuncionario(@RequestBody Funcionario funcionario){
        return funcionarioService.adicionarFuncionario(funcionario);
    }

    @GetMapping("/funcionario")
    public List<Funcionario> getAllFuncionarios(){
        return funcionarioService.listarFuncionarios();
    }

    @DeleteMapping("/funcionario/{funcionario_id}")
    public ResponseEntity<?> deleteFuncionario(@PathVariable Long funcionario_id){
        try {
            funcionarioService.apagarFuncionario(funcionario_id);
            return new ResponseEntity<>("Funcionário com Id: " + funcionario_id + " deletado com sucesso!", HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/funcionario/{funcionario_id}")
    public ResponseEntity<?> getFuncionarioPorId(@PathVariable Long funcionario_id){
        Funcionario funcionario = funcionarioService.buscarFuncionarioPorId(funcionario_id);
        if(funcionario == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(funcionario);
    }

    @PatchMapping("/funcionario/{funcionario_id}")
    public ResponseEntity<?> updateFuncionario(@PathVariable Long funcionario_id, @RequestBody Funcionario funcionario){
        Funcionario funcionarioAtualizado = funcionarioService.atualizarFuncionario(funcionario_id,funcionario);

        if(funcionarioAtualizado == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
        return ResponseEntity.ok(funcionarioAtualizado);
    }
}
