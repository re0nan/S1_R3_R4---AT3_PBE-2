import { Cliente } from "../models/Cliente.js";
import { Endereco } from "../models/Endereco.js";
import { Telefone } from "../models/Telefone.js";

import clienteRepository from "../repositories/clienteRepository.js";
import clienteRepository from "../repositories/clienteRepository.js";
import clienteRepository from "../repositories/clienteRepository.js";



const clienteController = {
    criar:async (req, res) => {
        try {
            let {nome, cpf, telefone, cep, endereco, complemento} = req.body;
            const categoria = Categoria.criar({ nome, cpf, telefone, cep, endereco, complemento});
            const result = await clienteRepository.criar(cliente);
            res.status(201).json({ result })
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor',
                errorMessage: error.message})
            }
        
        },
        atualizar: async (req, res) => {
          try {
            const id = Number(req.query.id);
            const { nome, cpf, telefone, cep, endereco, complemento} = req.body;
            const cliente = Cliente.editar({ nome, cpf, telefone, cep, endereco}, id);
            console.log(cliente.nome, cliente.cpf, categoria.telefone, categoria.cep, categoria.endereco, categoria.complemento)
            const result = await clienteRepository.editar(cliente);
            res.status(201).json({ result })
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor',
                errorMessage: error.message})
            }

        },
        deletar:async (req, res) => {
          try {
            const id = Number(req.params.id);
            const result = await clienteRepository.deletar(id);

            res.status(201).json({ result })
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor',
                errorMessage: error.message})
            }

        },
        selecionar: async (req, res) => {
          try {
            const result = await clienteRepository.selecionar();
            res.status(201).json({ result })
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor',
                errorMessage: error.message})
            }

        },

}

export default clienteController;

async function consultaCep(cep) {
    try{
        const resApi = await axios.get(`https://viacep.com.br/ws/${cep}/json`);

        if (respApi.data.erro) {
            throw new Error('CEP não encontrado');
        }
    
        return resApi.data;
    } catch (error) {
        console.error(error)
        throw new Error("Erro ao buscar o CEP", error.message);
    }
}