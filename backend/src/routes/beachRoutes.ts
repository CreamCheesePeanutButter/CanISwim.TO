import { Router } from "express";
import {
  listBeaches,
  listLocations,
  getBeachPictureByName,
} from "../controllers/beachController.ts";

const router = Router();

router.get("/", listBeaches);
router.get("/locations", listLocations);
router.get("/pic/:name", getBeachPictureByName);

export default router;
