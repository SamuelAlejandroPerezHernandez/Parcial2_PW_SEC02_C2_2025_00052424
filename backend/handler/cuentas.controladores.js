const cuentas = require('../data/cuentas');

exports.getAllCuentas = (req, res) => {
    res.json({
        data: cuentas,
        count: cuentas.length
    });
};

exports.getCuentaById = (req, res) => {
    const id = req.params.id;

    const findId = cuentas.find(c => c._id === id);

    if(findId){
        res.json({
            finded: true,
            account: findId
        });
    }
    else{
        res.json({
            finded: false
        })
    }
};

exports.getCuentaByQuery = (req, res) => {
    const query = req.query.queryParam;

    if (query) {
        const resultados = cuentas.filter(
            c => 
            c._id === query ||
            (c.client && c.client.toLowerCase().includes(query.toLowerCase())) ||
            (c.gender && c.gender.toLowerCase() === query.toLowerCase())
        )

        if(resultados.length === 0){
            return res.json({
                finded: false
            })
        }
        else if(resultados.length === 1){
            return res.json({
                finded: true,
                account: resultados[0]
            })
        }
        else{
            return res.json({
                finded: true,
                data: resultados
            })
        }
    }

    return res.json({
        count: cuentas.length,
         cuentas
    });
};

exports.getCuentasBalance = (req, res) => {
  const balances = cuentas.map(c => ({
    client: c.client,
    balance: c.balance
  }));

  res.json({ count: balances.length, data: balances });
};