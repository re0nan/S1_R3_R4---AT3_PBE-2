import { connection } from '../config/Database.js';

const clienteRepository = {

    criar: async (cliente, telefone, endereco) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            const sqlCli = 'INSERT INTO clientes (Nome, CPF) VALUES (?, ?)';
            const valuesCli = [cliente.nome, cliente.cpf];
            const [rowsCli] = await conn.execute(sqlCli, valuesCli);

            const sqlTel = 'INSERT INTO telefones (ClienteId, Numero) VALUES (?, ?)';
            const valuesTel = [rowsCli.insertId, telefone.numero];
            const [rowsTel] = await conn.execute(sqlTel, valuesTel);

            const sqlEnd = 'INSERT INTO enderecos (ClienteId, CEP, Logradouro, Complemento, Numero, Bairro, Cidade, UF,) VALUES (?,?,?,?,?,?,?)';
            const valuesEnd = [
                rowsCli.insertId,
                endereco.cep,
                endereco.logradouro,
                endereco.numero,
                endereco.bairro,
                endereco.cidade,
                endereco.uf,
                endereco.complemento,
              
            ];
            const [rowsEnd] = await conn.execute(sqlEnd, valuesEnd);

            await conn.commit();
            return { rowsCli, rowsTel, rowsEnd };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    editar: async (cliente, telefone, endereco) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            // cliente
            const sqlCli = 'UPDATE clientes SET Nome=?, CPF=? WHERE Id=?';
            const valuesCli = [cliente.nome, cliente.cpf, cliente.id];
            await conn.execute(sqlCli, valuesCli);

            // telefone
            const sqlTel = 'UPDATE telefones SET Numero=? WHERE ClienteId=?';
            const valuesTel = [telefone.numero, cliente.id];
            await conn.execute(sqlTel, valuesTel);

            // endereco
            const sqlEnd = 'UPDATE enderecos SET CEP=?, Logradouro=?, Numero=?, Bairro=?, Cidade=?, Complemento=? UF=? WHERE ClienteId=?';
            const valuesEnd = [
                endereco.cep,
                endereco.logradouro,
                endereco.numero,
                endereco.bairro,
                endereco.cidade,
                endereco.uf,
                endereco.complemento,
                cliente.id
            ];
            await conn.execute(sqlEnd, valuesEnd);

            await conn.commit();
            return { id: cliente.id };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    selecionar: async () => {
        const sql = `
            SELECT c.*, t.Numero as telefone, e.CEP, e.Logradouro, e.Numero, e.Bairro, e.Cidade, e.UF
            FROM clientes c
            LEFT JOIN telefones t ON t.ClienteId = c.Id
            LEFT JOIN enderecos e ON e.ClienteId = c.Id
        `;
        const [rows] = await connection.execute(sql);
        return rows;
    },

    deletar: async (id) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            await conn.execute('DELETE FROM telefones WHERE ClienteId=?', [id]);
            await conn.execute('DELETE FROM enderecos WHERE ClienteId=?', [id]);
            await conn.execute('DELETE FROM clientes WHERE Id=?', [id]);

            await conn.commit();
            return { id };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    }

};

export default clienteRepository;