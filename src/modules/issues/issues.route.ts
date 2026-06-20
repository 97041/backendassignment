import { Router } from "express";
import { issuesController } from "./issues.controller";
import { OPERATOR_ROLE } from "../../types";
import auth from "../../middleware/auth";
import datadecider from "../../middleware/datadecider";
import deleteownerdecider from "../../middleware/deleteownerdecider";



const router = Router();

router.post("/",auth(OPERATOR_ROLE.contributor,OPERATOR_ROLE.maintainer),issuesController.createIssues);

router.get("/", issuesController.getIssues);

router.get("/:id", issuesController.getSingleissue);

router.patch("/:id",auth(OPERATOR_ROLE.contributor,OPERATOR_ROLE.maintainer),datadecider,issuesController.updateIssue);

router.delete("/:id",auth(OPERATOR_ROLE.contributor,OPERATOR_ROLE.maintainer),deleteownerdecider,issuesController.deleteIssue);



export const issuesRoute = router;