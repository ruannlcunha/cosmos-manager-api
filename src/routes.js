import { Router } from 'express';
import personagemRoutes from './routes/personagem.routes.js';
import imagemRoutes from './routes/imagem.routes.js';
import usuarioRoutes from './routes/usuario.routes.js';
import campanhaRoutes from './routes/campanha.routes.js';
import receitaRoutes from './routes/receita.routes.js';
import itemRoutes from './routes/item.routes.js';
import { ok } from './config/http/response.js';

const router = Router();

router.get('/conexao', (req, res)=>{return ok(res, true);});

router.use('/personagens', personagemRoutes);
router.use('/imagens', imagemRoutes);
router.use('/usuarios', usuarioRoutes);
router.use('/campanhas', campanhaRoutes);
router.use('/receitas', receitaRoutes);
router.use('/itens', itemRoutes);

export default router;
