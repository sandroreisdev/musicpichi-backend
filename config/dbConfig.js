const sequelize = require('sequelize')

const conexao = new sequelize('defaultdb', 'avnadmin', 'AVNS_0TV_hATE20nyXuvHGHa', {
    host: 'musicpitch-sandroreisdev-98c3.g.aivencloud.com',
    port:'28524',
    dialect: 'mysql',
    dialectOptions:{ //basicamente é o sertificado de segurança
        ssl:{
            require:true,
            rejectUnauthorized: false
        }
    },
    logging:false
})

async function testarConexao() {
    try{

        await conexao.authenticate()
        console.log("Banco conectado com sucesso")

    } catch(err){
        console.log("Não deu certo, moio")
    }
}

testarConexao()

module.exports = conexao