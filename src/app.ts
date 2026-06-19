import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRoute } from "./modules/user/user.route";
import { Authroute } from "./modules/auth/auth.route";
import { issuesRoute } from "./modules/issues/issues.route";




const app:Application = express();

app.use(express.json());


app.get('/', (req: Request, res: Response) => {
  res.send('Hello rld!');
})


app.use("/api/auth/signup", userRoute);
app.use("/api/auth/login", Authroute );
app.use("/api/issues", issuesRoute );

export default app;

