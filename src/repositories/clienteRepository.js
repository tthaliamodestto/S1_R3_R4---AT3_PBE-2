import { connection } from "../configs/Database.js";

const clienteRepository = {
    criar: async (cliente) => {
        const conn = await connection.getConnection(); 
        
        try {
            await conn.beginTransaction(); 

            const sqlCliente = 'INSERT INTO clientes (Nome, Cpf) VALUES (?, ?);';
            const [resultCliente] = await conn.execute(sqlCliente, [cliente.nome, cliente.cpf]);
            const idCliente = resultCliente.insertId;

            const end = cliente.endereco;
            const sqlEndereco = 'INSERT INTO enderecos (IdCliente, Cep, Logradouro, Numero, Complemento, Bairro, Cidade, Uf) VALUES (?, ?, ?, ?, ?, ?, ?, ?);';
            await conn.execute(sqlEndereco, [idCliente, end.cep, end.logradouro, end.numero, end.complemento || null, end.bairro, end.cidade, end.uf]); 

            const sqlTelefone = 'INSERT INTO telefones (IdCliente, Numero) VALUES (?, ?);';
            for (const telefone of cliente.telefones) {
                await conn.execute(sqlTelefone, [idCliente, telefone]); 
            }

            await conn.commit(); 
            
            return { id: idCliente, ...cliente }; 

        } catch (error) {
            await conn.rollback(); 
            throw error;
        } finally {
            conn.release(); 
        }
    },

    selecionar: async () => {
        const sql = 'SELECT * FROM clientes;';
        const [rows] = await connection.execute(sql);
        return rows;
    }
}

export default clienteRepository;