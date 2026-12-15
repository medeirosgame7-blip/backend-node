import express from 'express'
import { DataTypes, Sequelize } from 'sequelize'

const sequelize = new Sequelize('Biblioteca',
     'root',
      'alunolab',
       { host: 'localhost', dialect: 'mysql' }

)

const Livro = sequelize.define('livro', {
    titulo: DataTypes.STRING,
    autor: DataTypes.STRING,
    anoPublicacao: DataTypes.INTEGER
}, { tableName: 'livros' })
const app = express()

app.use(express.json())


app.post('/livros', async (req, res) => {
    const livro = {
        titulo: req.body.titulo,
        autor: req.body.autor, 
        anoPublicacao: req.body.anoPublicacao
    }

    try {
        const livroCadastrado = await Livro.create(livro)

        return res.status(201).json(livroCadastrado)
    } catch (erro) {
        return res.status(500).json({mensagem: 'Erro ao cadastrar livro.'})
    }
})
app.get('/livros', async (req, res) => {
    try {
        const livros = await Livro.findAll();

        return res.status(200).json(livros);
    } catch (error) {
        console.error(error.messagem);
        return res.status(500).json({ error: 'Erro ao cadastrar livro'})
    }
})

app.get('/livros/:id', async (req, res) => {
    const id = Number(req.params.id)

    try {
        const livro = await Livro.findByPk(id)

        if (!livro) {
            return res.status(404).json({ menssagem: 'Livros não encontrado'})
        }

        return res.status(200).json(livro)
    } catch (erro) {
        return res.status(500).json({ messagem: 'Erro ao buscar livro' })
    }
})

app.put('/livros/:id', async (req, res) => {
    const id =Number(req.params.id)

    const livro = {
          titulo: req.body.titulo,
          autor: req.body.autor, 
          anoPublicacao: req.body.anoPublicacao
    }

    try {
        const livroEncontrado = await Livro.findByPk(id)

        if (!livroEncontrado) {
            return res.status(404).json({ mensagem: 'Livro não encontrado' })
        }

        await livroEncontrado.update(livro)

        return res.status(201).json(livroEncontrado)
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao atualizar o livro.'})
    }
})

app.delete('/livros/:id', async (req, res) => {
    const id = Number(req.params.id)

    try {
        const livroEncontrado = await Livro.findByPk(id)

        if (!livroCadastrado) {
            return res.status(404).json({ mensagem: 'Livro não encontrado' })
        }

        await livroEncontrado.destroy({
            where: {
                id: id
            }
        })

        return res.status(204).end()
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao excluir livro.' })
    }
})

async function iniciar() {
    try{
        await sequelize.sync()

        app.listen(3000, () => {
            console.log("Servidor rodando em http://localhost:3000")
        }) 
    } catch (erro) {
        console.error('falha ao iniciar a API', erro.message)
    }
    
}

iniciar()

