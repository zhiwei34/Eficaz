var express = require('express');
var router = express.Router();
var usuariosModel = require('./../../models/usuariosModel');

// para q traiga el diseño del formulario de login
router.get('/', function(req, res, next) {

  res.render('admin/login', { layout: 'admin/layout' });
});

//destruir la sesión
router.get('/logout', function(req, res, next) {
    req.session.destroy(); //destruir las variables de sesión (id y usuario)
    res.render('admin/login', {
        layout: 'admin/layout'
    });
});

// procesar el formulario de login a traves del metodo post
router.post('/', async (req, res, next) => {
    try {
        var usuario = req.body.usuario;
        var clave = req.body.clave;

        var data = await usuariosModel.getUserByUsernameAndPassword(usuario, clave);

        if (data != undefined) {
            req.session.id_usuario = data.id;
            req.session.nombre = data.usuario;
            res.redirect('/admin/novedades');
        } else {
            res.render('admin/login', {
                layout: 'admin/layout',
                error: true
            });
        }
    } catch (error) {
        console.log(error);
    }
});

module.exports = router;