import { Router } from "express";

import { DeliveriesController } from "../controllers/deliveries-controller";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated";

import { verifyUserAuthorization } from "@/middlewares/verifyUserAuthorization";
import { DeliveriesStatusController } from "@/controllers/deliveries-status-controller";

const deliveriesRoutes = Router();

const deliveriesController = new DeliveriesController();
const deliveriesStatusController = new DeliveriesStatusController();

//Antes de acessar as rotas, o middleware ensureAuthenticated verifica se o usuário está autenticado, e o middleware verifyUserAuthorization verifica se o usuário tem a autorização necessária para acessar as rotas de entregas, que é "sale" nesse caso.
deliveriesRoutes.use(ensureAuthenticated, verifyUserAuthorization(["sale"]));


deliveriesRoutes.post("/", deliveriesController.create);

deliveriesRoutes.get("/", deliveriesController.index);

deliveriesRoutes.patch("/:id/status", deliveriesStatusController.update);

export { deliveriesRoutes };