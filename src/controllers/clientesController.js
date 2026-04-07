import axios from 'axios'; 
import { Cliente } from "../models/Clientes.js";
import clienteRepository from '../repositories/clienteRepository.js';

const clientesController = { 
    criar: async (req, res) => {
        try {
        
            const { nome, cpf, telefones, cep, numero, complemento } = req.body;
            const cepRegex = /^[0-9]{8}$/;

            if (!cepRegex.test(cep)) {
                return res.status(400).json({ message: 'Verifique o cep informado' });
            }

            const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
            if (respApi.data.erro) {
                return res.status(400).json({ message: 'erro ao consultar o CEP na API' });
            }

            const enderecoComposto = {
                cep: cep,
                logradouro: respApi.data.logradouro,
                numero: numero,
                complemento: complemento,
                bairro: respApi.data.bairro,
                cidade: respApi.data.localidade,
                uf: respApi.data.uf
            };

            const cliente = Cliente.criar({
                nome: nome,
                cpf: cpf,
                endereco: enderecoComposto,
                telefones: telefones
            });

            const result = await clienteRepository.criar(cliente);

          
            
            res.status(201).json(result);

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor' });
        }
    },
    
    selecionar: async (req, res) => {
        try {
            const result = await clienteRepository.selecionar();
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Erro ao selecionar clientes' });
        }
    }
}

export default clientesController; 