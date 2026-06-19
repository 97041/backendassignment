import { Router } from "express";
import { issuesController } from "./issues.controller";
import { OPERATOR_ROLE } from "../../types";
import auth from "../../middleware/auth";



const router = Router();

router.post("/",auth(OPERATOR_ROLE.contributor,OPERATOR_ROLE.maintainer),issuesController.createIssues);

router.get("/", issuesController.getIssues);

export const issuesRoute = router;